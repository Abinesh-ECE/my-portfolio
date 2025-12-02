import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-gray-200 mt-12 ml-2">
      <div className='max-w-6xl mx-auto text-lg space-y-2 ' >
        <div className="flex flex-col justify-center pt-8 space-y-2">
          <h3 className='mb-4 text-2xl'>Get in <span className='font-extrabold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent text-3xl'>Touch</span></h3>
          <p>Email: <a href="mailto:abinesh03.tvm@gmail.com" className='text-gray-300 hover:text-white'>abinesh03.tvm@gmail.com</a></p>
          <p>Phone: <a href="tel:+916382676559" className='text-gray-300 hover:text-white'>6382676559</a></p>
        </div>
        <ul className="flex flex-row space-x-2 pt-1 text-gray-400 ">
          <li>
            <a href="https://github.com/Abinesh-ECE" target="_blank" rel="noopener noreferrer">
              <FaGithub className="w-5 h-5  hover:text-white" />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/abinesh-d-823b95228/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="w-5 h-5  hover:text-white" />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/abinesh_19_?igsh=MTN3MzJ5eXdzdnlnbw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="w-5 h-5  hover:text-white" />
            </a>
          </li>
        </ul>
      </div>
       <p className='text-center pt-4 '>&copy; 2025 Abinesh D. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
