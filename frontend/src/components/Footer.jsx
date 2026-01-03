import React, { useState }  from 'react'
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { MdPhone } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa6";
import { FiInstagram } from "react-icons/fi";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FiMinus } from "react-icons/fi";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function Footer() {


  return (
<footer className="bg-[#548C7B] mt-2  text-white py-12 pt-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg">Quick Links</h3>
          <ul className="mt-2 space-y-2">
            <li><a href="/" className="hover:text-yellow-300">Home</a></li>
            <li><a href="learn-more" className="hover:text-yellow-300">About Us</a></li>
            <li><a href="/shop" className="hover:text-yellow-300">Shop</a></li>
            {/* <li><a href="#" className="hover:text-yellow-300">Blog</a></li> */}
            <li><a href="/contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bold text-lg">Services</h3>
          <ul className="mt-2 space-y-2">
            <li><a href="#" className="hover:text-yellow-300">Organic Products</a></li>
            <li><a href="#" className="hover:text-yellow-300">Farm Equipment</a></li>
            <li><a href="#" className="hover:text-yellow-300">Consultation</a></li>
            <li><a href="#" className="hover:text-yellow-300">Soil Testing</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold text-lg">Legal</h3>
          <ul className="mt-2 space-y-2">
            <li><a href="#" className="hover:text-yellow-300">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-300">Terms of Service</a></li>
            <li><a href="#" className="hover:text-yellow-300">Cookie Policy</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-bold text-lg">Follow Us</h3>
          <div className="mt-3 flex justify-center md:justify-start space-x-4">
            <a href="#" className="text-xl hover:text-yellow-300"><FaFacebookF /></a>
            <a href="#" className="text-xl hover:text-yellow-300"><FiInstagram /></a>
            <a href="#" className="text-xl hover:text-yellow-300"><FaYoutube /></a>
            <a href="#" className="text-xl hover:text-yellow-300"><FaXTwitter /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-500 mt-6 pt-4 text-center text-sm">
        © 2025 GreenHarvest Farms. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
