import React, { use } from 'react';
import CustomerInfo from '../Customer/CustomerInfo';


const CustomerData = ({ customerData, progress,handleProgress }) => {
    const cData = use(customerData)
    return (
        <div className='col-span-2 py-10'>
            <h3 className="text-2xl font-semibold mb-4
             text-black">Customer Tickets</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 '>
                {
                    cData.map(customer =>
                        <CustomerInfo
                            progress={progress}
                            handleProgress={handleProgress}
                            customer={customer}
                            key={customer.id}

                        >

                        </CustomerInfo>)
                }
            </div>
        </div>


    );
};

export default CustomerData;