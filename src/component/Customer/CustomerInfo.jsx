import React from 'react';

const CustomerInfo = ({ customer, handleProgress }) => {

    return (
        <div className=''>
            <div onClick={() => { handleProgress(customer) }} className='p-5 space-y-2 bg-white shadow-sm w-full rounded-lg'>
                <div className='md:flex  justify-between items-center sm:space-y-1'>
                    <h1 className='text-md font-bold text-black'>{customer.title}</h1>
                    <div className={`flex  gap-1 items-center sm:pr-2 md:p-2 py-1 justify-center text-center ${customer.status === "Open" ? "bg-green-300 rounded-full text-black" : customer.status === "In-Progress" ? "rounded-full text-[#9C7700] bg-[#F8F3B9]" : "text-blue-50"
                        }`}>
                        <span className={`text-center ${customer.status === "Open" ? " text-green-700" : customer.status === "In-Progress" ? "text-[#9C7700]" : "text-blue-50"
                            }`}><i className="fa-solid fa-circle "></i></span>
                        <p className='text-xs font-semibold'>{customer.status}</p>
                    </div>
                </div>
                <div>
                    <p className='text-sm text-gray-400'>{customer.description}</p>
                </div>
                <div className='md:flex  justify-between items-center'>
                    <div className='md:flex   gap-4 items-center'>
                        <p className='text-sm text-gray-500'>#{customer.id}</p>
                        <span
                            className={`text-xs font-semibold ${customer.priority === "High" ? "text-[#F83044]" :
                                customer.priority === "Medium"
                                    ? "text-[#9C7700]"
                                    : "text-[#02A53B]"
                                }`}
                        >
                            {customer.priority} Priority
                        </span>
                    </div>
                    <div className='flex gap-4 items-center'>
                        <p className='text-gray-400 text-sm'>{customer.assignee}</p>
                        <div className='hidden md:block  text-gray-500 text-sm gap-1'>
                            <span className='hidden md:block'>
                                <i className="fa-solid fa-calendar"></i>
                            </span>
                            <p className='text-sm'>{customer.date}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerInfo;