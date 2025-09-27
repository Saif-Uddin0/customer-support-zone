import React from 'react';

const Footer = () => {
    return (
        <section className=" bg-black ">
            <div className="mx-auto container lg:px-18 lg:pt-12 px-6 pt-4 ">
                <div className="border-b border-gray-600">
                    <div className="flex lg:justify-between lg:flex-row flex-col gap-6 lg:pb-14 pb-5">
                        <div>
                            <h3 className="text-[#FFFFFF] text-xl font-semibold">CS — Ticket System</h3>
                            <p className="text-gray-500 text-[16px] w-[350px] mt-3">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                        </div>
                        <div className="">
                            <p className="text-[#FFFFFF]  text-lg">Company</p>
                            <ul className="text-gray-500 mt-3">
                                <li className="mt-3">About Us</li>
                                <li className="py-2">Our Mission</li>
                                <li className="">Contact Saled</li>
                            </ul>
                        </div>
                        <div className="">
                            <p className="text-[#FFFFFF] text-lg ">Services</p>
                            <ul className="text-gray-500">
                                <li className="mt-3">Products & Services</li>
                                <li className="py-2">Customer Stories</li>
                                <li>Download Apps</li>
                            </ul>
                        </div>
                        <div className="">
                            <p className="text-[#FFFFFF]  text-lg">Information</p>
                            <ul className="text-gray-500">
                                <li className="mt-3">Privacy Policy</li>
                                <li className="py-2">Conditions</li>
                                <li>Join Us</li>
                            </ul>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[#FFFFFF]  text-lg ">Social Links</p>
                            <div className="space-y-1">
                                <p className='text-gray-500 text-sm font-semibold '><span className='text-white rounded-full mr-2'><i class="fa-brands fa-square-x-twitter rounded-full"></i></span>@CS — Ticket System</p>
                                <p className='text-gray-500 text-sm font-semibold '><span className='text-white rounded-full mr-2'><i class="fa-brands fa-instagram"></i></span>@CS — Ticket System</p>
                                <p className='text-gray-500 text-sm font-semibold '><span className='text-white rounded-full mr-2'><i class="fa-brands fa-facebook"></i></span>@CS — Ticket System</p>
                                <p className='text-gray-500 text-sm font-semibold '><span className='text-white rounded-full mr-2'><i class="fa-solid fa-envelope"></i></span>support@cst.com</p>
                            </div>
                        </div>
                    </div>


                </div>
                <div className="text-center lg:py-5 py-3">
                    <p className="text-gray-400 lg:text-[16px] text-[12px]">© 2025 CS — Ticket System. All rights reserved.</p>
                </div>

            </div>
        </section>
    );
};

export default Footer;