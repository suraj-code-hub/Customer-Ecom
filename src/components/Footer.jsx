import React from 'react'
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { FaSquarePinterest } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
const Footer = () => {
    return (
        <>
            <div className="main-footer">
                <div className="footer-div">
                    <h5 className="h5-get">Get in touch</h5>
                    <h6 className="h6-support">support@amrutam.global</h6>
                    <p className="p-amru">Amrutam Pharmaceuticals Pvt Ltd./</p>
                    <p>chitragupt ganj, Nai Sadak,Lashkar,</p>
                    <p>Gwalior - 474001</p>
                    <p>+91973171999</p>
                    <div className="footer-logo">
                        <ul className="footer-ul">
                            <li><FaSquareFacebook /></li>
                            <li><FaInstagramSquare /></li>
                            <li><IoLogoYoutube /></li>
                            <li><FaTwitter /></li>
                            <li><BsLinkedin /></li>
                            <li><FaSquarePinterest /></li>
                        </ul>
                    </div>
                </div>
                <div>
                    <ul>
                        <li className="h5-get">Information</li>
                        <li>About Us</li>
                        <li>Terms and Conditions</li>
                        <li>Privacy Policy</li>
                        <li>Privacy Policy for Mobile Apps</li>
                        <li>Shipping, return and cancellation Policy</li>
                        <li>Internation Delivery</li>
                        <li>For Businesses,Hotels,and Resorts</li>

                    </ul>
                </div>
                <div>
                    <h3 className="h5-get">Subscribe to our Newsletter and join Amrutam Family today!</h3>
                    {/* <div class="flex items-center justify-center min-h-screen bg-gray-100"> */}
                        {/* <div class="bg-white p-6 rounded-2xl shadow-lg flex"> */}
                            <input type="email" placeholder="Enter your email"
                                className="w-50 p-0.134 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                                <button
                                    className="bg-blue-600 text-white px-5 rounded-r-xl hover:bg-blue-700 transition">
                                    Subscribe
                                </button>
                        {/* </div> */}
                    {/* </div> */}

                </div>
            </div>
        </>
    )
}

export default Footer
