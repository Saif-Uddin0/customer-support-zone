import React from 'react';

const ResolvedTask = ({resovle }) => {
    
    return (
        <div className='space-y-1.5'>
            <h1 className='text-xl font-bold text-gray-700'>Resolved Task</h1>
            {resovle.length === 0 ?
                (<p className='text-sm text-gray-400'>No resolved tasks yet.</p>) :
                (
                    <ul className="space-y-2">
                        
                        {resovle.map((t ,index) => (
                            
                            <li key={index} className="bg-[#E0E7FF] w-full p-3 rounded text-sm font-semibold text-black">
                                {t.title}
                            </li>
                        ))}
                    </ul>
                )}
        </div>
    );
};

export default ResolvedTask;