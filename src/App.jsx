import { Suspense, useState } from 'react'
import './App.css'
import Banner from './component/Banner/Banner'
import Navbar from './component/Navbar/Navbar'
import CustomerData from './component/CustomerData/CustomerData'
import TaskStatus from './component/Task Status/TaskStatus'
import ResolvedTask from './component/ResolvedTask/ResolvedTask'
import Footer from './component/Footer/Footer'



const FtechCustomerData = async () => {
  const res = await fetch('/CustomerData.json')
  return res.json()
}



const customerData = FtechCustomerData()
console.log(customerData)

function App() {

  const [task, setTask] = useState(customerData);
  const [incri, setincri] = useState(1);
  const [progress, setProgress] = useState([])
  const [resovle, setResolved] = useState([])

  const handleProgress=(task) => {
    setProgress([...progress, task]);

    alert(task.title + " added to Task Status");
  }


  const handleResolved =()=>{

  }


  return (



    <>

      <Navbar></Navbar>
      <div className='bg-gray-200 py-40 px-10'>
        <Banner incri={incri}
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
              handleProgress={handleProgress}
            ></TaskStatus>
            <ResolvedTask></ResolvedTask>
          </div>
        </div>
      </div>
      <Footer></Footer>

    </>
  )
}

export default App
