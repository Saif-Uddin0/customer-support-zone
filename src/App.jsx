import { Suspense, useState } from 'react'
import './App.css'
import Banner from './component/Banner/Banner'
import Navbar from './component/Navbar/Navbar'
import CustomerData from './component/CustomerData/CustomerData'
import TaskStatus from './component/Task Status/TaskStatus'
import ResolvedTask from './component/ResolvedTask/ResolvedTask'
import Footer from './component/Footer/Footer'
  import { toast, ToastContainer } from 'react-toastify';



const FtechCustomerData = async () => {
  const res = await fetch('/CustomerData.json')
  return res.json()
}



const customerData = FtechCustomerData()
console.log(customerData)

function App() {

  const [task, setTask] = useState(customerData);
  const [progress, setProgress] = useState([])
  const [resovle, setResolved] = useState([])

  const handleProgress=(task) => {
    setProgress([...progress, task]);

    toast(task.title + " added to Task Status");
  }


  const handleResolved =(index)=>{
    const task = progress[index];
    setResolved([...resovle , task]);
    const newProgress = [...progress];
    newProgress.splice(index, 1);
    setProgress(newProgress);
    toast(task.title + ' moved to Resolved');
  }




  return (



    <>

      <Navbar></Navbar>
      <div className='bg-gray-200 py-40 px-10'>
        <Banner 
        progress={progress}
          resovle={resovle}
        ></Banner>

        <div className='flex gap-20 justify-center'>
          <Suspense fallback={<h1>Data is loading</h1>}>
            <CustomerData
              customerData={customerData}
              progress={progress}
              handleProgress={handleProgress}
            >

            </CustomerData>
          </Suspense>
          <div className='space-y-20 py-10'>
            <TaskStatus
              customerData={customerData}
              progress={progress}
              handleResolved={handleResolved}
            ></TaskStatus>
            <ResolvedTask
            resovle={resovle}
            
            ></ResolvedTask>
          </div>
        </div>
      </div>
      <Footer></Footer>


    <ToastContainer></ToastContainer>
    </>
  )
}

export default App
