import React from 'react';

const ResolvedTask = () => {
    const resolved =[]
    return (
        <div className='space-y-1.5'>
            <h1 className='text-xl font-bold text-gray-700'>Resolved Task</h1>
            {resolved.length === 0 ?
                (<p className='text-sm text-gray-400'>No resolved tasks yet.</p>) :
                (
                    <ul className="space-y-2">
                        {resolved.map((ticket) => (
                            <li key={ticket.id} className="bg-[#E0E7FF] w-full p-3 rounded text-lg text-black">
                                Incorrect Billing Address
                            </li>
                        ))}
                    </ul>
                )}
        </div>
    );
};

export default ResolvedTask;