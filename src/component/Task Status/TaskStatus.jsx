import React from 'react';

const TaskStatus = ({progress, handleResolved }) => {

 
    return (
        <div>
      <h3 className="text-xl font-bold mb-4 text-gray-700">Task Status</h3>
      {progress.length === 0 ? (
        <p className="text-sm text-gray-400">Select a ticket to add</p>
      ) : (
        <div className="space-y-4 w-full">
          {progress.map((ticket ,index) => (
            <div
              key={ticket.id}
              className="bg-white p-3 rounded shadow flex flex-col justify-between items-center space-y-4"
            >
              <div className='flex justify-center gap-5 text-black'>
                <h2 className="text-sm font-medium ">{ticket.title}</h2>
                <button><i class="fa-solid fa-trash"></i></button>
              </div>
              <button
                onClick={() => {handleResolved(index)}}
                className="bg-green-500 text-white px-3 py-1 text-xs rounded w-full"
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
    );
};

export default TaskStatus;