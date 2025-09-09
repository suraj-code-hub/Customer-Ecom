import React, { useState } from 'react'
import { IoMdCall } from "react-icons/io";
import { AiOutlineMenu } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { FaCartArrowDown } from "react-icons/fa";
import { RiNotification2Fill } from "react-icons/ri";
import { SlArrowDown } from "react-icons/sl";
import img from "../../public/photo-1.png"
import { Link } from "react-router-dom";
import img2 from "../../public/p4.png";
import img3 from "../../public/p3.png";
// import img_3 from "../../public/pre.png";
import img_1 from "../../public/card1.jpg";
import Card from "./Card";
import img_2 from "../../public/card2.jpg";
import Footer from "./Footer";
import img_3 from "../../public/pre.png";
import img_4 from "../../public/box-p.png";
import img_6 from "../../public/GAP.png";
import demo_1 from "../../public/demo.mp4";

const Forum = () => {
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

                <div className="first-box">
                    {/* <div className="first-box-h3"><h3>Your first 5 minutes call is free.</h3></div> */}
                    <h3>Your first 5 minutes call is free.</h3>
                    <div className="try">
                        <div className="first-box-btn">
                            <p><IoMdCall /></p>
                            <h2>Try Instant Free Call Now</h2>

                        </div>
                    </div>
                </div>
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
            </div>

            <div className="main-detail-page">

                <div className="second-detail">
                    <div className="detail-img">
                        <img src={img_1} />
                        <div className="details-image">
                            <img src={img_1} className="small-image" />
                            <img src={img_1} className="small-image" />
                            <img src={img_1} className="small-image" />
                        </div>
                    </div>
                    <div className="detail-main-text">
                        <h3 className="detail-h3">Amrutam Kuntal Care Hair Spa | Do-it-yourself Hair Treatment</h3>

                        <h5 className="detail-h5">Rs-649</h5>
                        <div className="detail-200">
                            <div className="detail-ml">200 ml</div>
                            <div className="detail-ml-2">100 ml</div>
                        </div>
                        <div className="detail-cart">
                            <div className="detail-1">
                                <div className="detail-ptag">+</div>
                                <div className="detail-ptag">1</div>
                                <div className="detail-ptag">-</div>
                            </div>
                            <div className="detail-add">Add to cart</div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati dolores ipsum, officiis soluta necessitatibus nulla repellendus consequuntur modi animi quis quas, est ullam sit unde hic nobis fugiat? Omnis, aliquam?</p>

                    </div>
                </div>
            </div>

            <div className="card">
                <Card
                    title="Amrutam Kuntal care Spa | Do-it yourself Hair Treatment"
                    tittle="Rs 649.00 - 200 ml"
                    img={img_1}
                />
                <Card
                    title="Amrutam Kuntal care Herbal Shampoo | Healthy, Natural and Dynamic Hair"
                    tittle="Rs 649.00 - 200 ml"
                    img={img_2} />

                <Card
                    title="Amrutam Nari Sonadararya Malt | Complete Care For Women's Health And Beauty"
                    tittle="Rs 649.00 - 200 ml"
                    img={img_1} />
            </div>

            {/* <div className="voice-box">
                <h4>Trust the voice</h4>
                <div className=" voice-video">
                    <Link to={demo_1}></Link>
                </div>
            </div> */}

            <div className="demo_video_box">
                {/* style={{ textAlign: "center", marginTop: "20px" }}> */}
                <h2>Trust This Video</h2>
                <video
                    width="50%"
                    controls
                    autoPlay={true}
                    muted
                    loop
                >
                    <source src="/demo.mp4" type="video/mp4" />
                    {/* Your browser does not support the video tag. */}
                </video>
            </div>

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


            <Footer />
        </>
    )
}

export default Forum
