import React, { useState } from 'react'
import { IoMdCall } from "react-icons/io";
import Small_card from "./Small_card"
import { AiOutlineMenu } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { FaCartArrowDown } from "react-icons/fa";
import { RiNotification2Fill } from "react-icons/ri";
import { SlArrowDown } from "react-icons/sl";
import img from "../../public/photo-1.png"
import { Link } from "react-router-dom";
import img2 from "../../public/p4.png";
import img3 from "../../public/p3.png";
import { IoIosArrowBack } from "react-icons/io";
import Footer from "./Footer";
import img_3 from "../../public/pre.png";
import img_4 from "../../public/box-p.png";
import img_6 from "../../public/GAP.png";
import img_1 from "../../public/card1.jpg";
import phoo from "../../public/dsdf.png";




const Cart = () => {
    const [menu, setMenu] = useState(false);
    const navItems = [

        {
            id: 1,
            text: <Link to="/">Home</Link>
        },
        ,
        {
            id: 2,
            text: "Find doctors"
        },
        {
            id: 3,
            text: "Lab Tests"
        },
        {
            id: 4,
            text: "Shop"
        },
        {
            id: 5,
            text: <Link to="/forum">Forum</Link>

        },
        {
            id: 6,
            text: "About Us"
        },
        {
            id: 7,
            text: <Link to="/cart"><FaCartArrowDown /></Link>
        },
        {
            id: 8,
            text: <RiNotification2Fill />
        },
        {
            id: 9,
            text: <SlArrowDown />
        }
    ]
    return (
        <>
            <div className="xc">

                {/* <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0"> */}
                <div className="nav">
                    <div className="box-2">
                        <p>+919826352321</p>
                        <h2 className="brand-name">AMRUTAM</h2>

                    </div>
                    <div className="flex justify-between items-center h-16">
                        {/* <div className=" flex space-x-2">
                                       <img src={img} className="h-12 w-12 rounded-full" alt=" " />
                                       <h1 className="font-semibold text-2xl cursor-pointer">
                                           Suraj <span className="text-green-500 text-2xl">|</span>
                                           <p className="text-sm">Mern-Stack</p>
                                       </h1>
                                   </div> */}



                        {/*-----------------Desktop-Navbar----------------*/}
                        <div>
                            <ul className="hidden md:flex space-x-8">
                                {/* Map */}
                                {
                                    navItems.map(({ id, text }) => (
                                        <li className="hover:scale-105 duration-200 cursor-pointer" key={id}>{text}</li>
                                    ))
                                }
                            </ul>
                            <div onClick={() => setMenu(!menu)} className="md:hidden">
                                {menu ? <AiOutlineMenu size={24} /> : <IoClose size={24} />}
                            </div>
                        </div>
                    </div>
                    {/*-------------------Mobile--Navbar----------*/}

                    {menu && (
                        <div className="">
                            <ul className="md:hidden flex flex-col items-center justify-center  space-y-3 text-xl">
                                {/* map */}
                                {
                                    navItems.map(({ id, text }) => (
                                        <li className="hover:scale-105 duration-200  font-semibold cursor-pointer" key={id}>{text}</li>
                                    ))
                                }
                            </ul>
                        </div>
                    )}

                    <div className="search-box">
                        <img src={img} className="" alt=" " />
                    </div>
                </div>
                {/* --------------------nav bax end------------------------------------- */}


                {/* ----------------------list icon start-------------------------------- */}
                <div className="list-item-div">
                    <div className="list-1">
                        <ul className="list-item">
                            <li><img src={img2} className="arrow"></img>All</li>
                            <li><img src={img2} className="arrow"></img>Hair</li>
                            <li><img src={img2} className="arrow"></img>Skin</li>
                            <li><img src={img2} className="arrow"></img>Digestion</li>
                            <li><img src={img2} className="arrow"></img>Bones</li>
                            <li><img src={img3} className="arrow"></img>More</li>
                        </ul>
                    </div>
                </div>

                {/* ----------------------list icon end-------------------------------- */}

                {/* ----------------------------Back-Button---------------------------- */}
                <div className="main-back-btn">
                    <div className="back-arrow-btn">< IoIosArrowBack /> Back</div>
                </div>


                {/* ----------------------------photo-box-card----------------------- */}

                <div className="second-cart">
                    <div className="ge">
                        <div className="cart-img-box">
                            <div className="cart-img">
                                <img src={img_1} className="cart-img-d" />
                            </div>

                            <div className="re">
                                <h1 className="vb">Gokhru</h1>
                                <p>Also Known as Tribulus, it's used to prevent infections and manage</p>
                                <p>diabetes. its known for its potention to boost testosterone levels and</p>
                                <p>improve reproductive health</p>
                            </div>
                        </div>

                        <div className="uj">
                            <Small_card

                                title="Amrutam Kuntal Care Herbal"
                                tittle="Shampoo | Healthy,Natural..."
                                title_h="Rs-649.00"
                                img={phoo}
                            />

                            <Small_card

                                title="Amrutam Kuntal Care Herbal"
                                tittle="Shampoo | Healthy,Natural..."
                                title_h="Rs-649.00"
                                img={phoo}
                            />

                            <Small_card

                                title="Amrutam Kuntal Care Herbal"
                                tittle="Shampoo | Healthy,Natural..."
                                title_h="Rs-649.00"
                                img={phoo}
                            />

                            <Small_card

                                title="Amrutam Kuntal Care Herbal"
                                tittle="Shampoo | Healthy,Natural..."
                                title_h="Rs-649.00"
                                img={phoo}
                            />
                        </div>
                    </div>

                </div>


                {/*-----------------------------------------------------------------------------------*/}
                <div className="p-box">

                    <div className="p-2">
                        <div className="p-3">
                            <h2 className="p-text">Download Amrutam Ayurveda App Now</h2>
                            <p className="p-lorem">Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, quam? Odit laudantium accusamus laboriosam sunt.</p>
                            <div className="main-4-box">
                                <div className="p-w">
                                    <img src={img_3} className="img-3" />
                                    <p className="p">Access To Prescriptions</p>
                                </div>
                                <div className="p-w">
                                    <img src={img_3} className="img-3" />
                                    <p className="p">Access To Prescriptions</p>
                                </div>
                                <div className="p-w">
                                    <img src={img_3} className="img-3" />
                                    <p className="p">Access To Prescriptions</p>
                                </div>
                                <div className="p-w">
                                    <img src={img_3} className="img-3" />
                                    <p className="p">Access To Prescriptions</p>
                                </div>
                                <div className="app-logo">
                                    <img src={img_6} />
                                </div>
                            </div>
                        </div>
                        <div className="fg">
                            <img src={img_4} />
                        </div>
                    </div>
                </div>

                {/*-----------------------------Footer------------------------------------------------*/}

                <Footer />

            </div>
        </>
    )
}

export default Cart
