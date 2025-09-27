import React from 'react';

const Navbar = () => {
    return (
        <div className=' bg-white shadow-sm'>
            <div class="navbar max-w-[1200px] mx-auto ">
                <div class="block md:hidden dropdown">
                    <div tabindex="0" role="button" class="btn btn-ghost btn-circle hover:bg-green-500 hover:border-0 hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-black hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
                    </div>
                    <ul
                        tabindex="0"
                        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Home</a></li>
                        <li><a>FAQ</a></li>
                        <li><a>Changelog</a></li>
                        <li><a>Blog</a></li>
                        <li><a>Download</a></li>
                        <li><a>Contact</a></li>
                    </ul>
                </div>

                <div class="flex-1">
                    <a class="btn btn-ghost text-lg md:text-xl text-black hover:bg-indigo-700 hover:text-white">CS — Ticket System</a>
                </div>
                <div class="flex items-center">
                    <div className='hidden md:block'>
                        <ul className="menu menu-horizontal px-2 text-black">
                            <li><a className='text-black'>Home</a></li>
                            <li><a className='text-black'>FAQ</a></li>
                            <li><a className='text-black'>Changelog</a></li>
                            <li><a className='text-black'>Blog</a></li>
                            <li><a className='text-black'>Download</a></li>
                            <li><a className='text-black'>Contact</a></li>
                        </ul>
                    </div>
                    <button class="btn text-white rounded-lg border-0 bg-gradient-to-r from-[#422AD5] to-[#9F62F2]">
                        <i class="fa-solid fa-plus"></i>
                        New Ticket
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;