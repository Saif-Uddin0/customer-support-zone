import React from 'react';

const Navbar = () => {
    return (
        <div class="navbar bg-base-100 shadow-sm">
            <div class="flex-1">
                <a class="btn btn-ghost text-xl">CS — Ticket System</a>
            </div>
            <div class="flex">
                <ul class="menu menu-horizontal px-1">
                    <li><a>Home</a></li>
                    <li><a>FAQ</a></li>
                    <li><a>Changelog</a></li>
                    <li><a>Blog</a></li>
                    <li><a>Download</a></li>
                    <li><a>Contact</a></li>
                </ul>
                <button class="btn">
                    
                    New Ticket
                </button>
            </div>
        </div>
    );
};

export default Navbar;