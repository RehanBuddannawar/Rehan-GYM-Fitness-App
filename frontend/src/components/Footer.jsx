import React from 'react'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer>
     <p className="text-sm text-gray-400 mt-6">
          © Coded By Rehan Buddannawar | All rights reserved.
        </p>
         <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/profile.php?id=61579442159429&sk=map" },
            { icon: <FaTwitter />, link: "https://x.com/RehanMB9092" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/rehan-buddannawar-44677330a" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/rehan__buddannawar?igsh=NGc5YXdzNDY5em9t&utm_source=qr" },
            { icon: <FaGithub />, link: "https://github.com/RehanBuddannawar" },
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        
    </footer>
    
  )
}

export default Footer
