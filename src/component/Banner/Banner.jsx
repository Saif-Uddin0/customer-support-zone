import React from 'react';
import Img1 from '../../assets/vector1.png'
import Img2 from '../../assets/vector2.png'

const Banner = ({ progress, resovle }) => {
    
    return (
        <div className="grid grid-cols-2 gap-6 mb-6 max-w[1200px] mx-auto">
            <div className="relative bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-xl  text-center ">
                <div className='flex justify-between items-center overflow-hidden'>
                    <div className=' w-full bg-cover'>
                        <img className='' src={Img1} alt="" />
                    </div>
                    <div className=''>
                        <h2 className="text-lg">In-progress</h2>
                        <p className="text-4xl font-bold">{progress.length}</p>
                    </div>
                    <div className='w-full '>
                        <img className='rotate-y-180' src={Img1} alt="" />
                    </div>

                </div>

            </div>
            <div className="relative bg-gradient-to-l from-[#00827A] to-[#54CF68] text-white rounded-xl  text-center h-full">
                <div className=' flex justify-between items-center overflow-hidden'>
                    <div className=' w-full '>
                        <img className='' src={Img1} alt="" />
                    </div>
                    <div className='text-center mx-auto my-auto'>
                        <h2 className="text-lg font-semibold">Resolved</h2>
                        <p className="text-3xl font-bold">{resovle.length}</p>
                    </div>
                    <div className='  w-full '>
                        <img className='-rotate-y-180' src={Img1} alt="" />
                    </div>


                </div>

            </div>
        </div>

    );
};

export default Banner;