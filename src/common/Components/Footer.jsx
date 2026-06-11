import React from "react";
import { Link }from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">BlueStay</h2>
          <p className="text-sm text-blue-100">
            Find and book the best hotels around the world at affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <Link to='/' >  <li className="hover:text-white cursor-pointer">Home</li> </Link>
             <Link to='/about' > <li className="hover:text-white cursor-pointer">  About</li></Link> 
            <Link to='/all-hotel' > <li className="hover:text-white cursor-pointer">Hotels</li></Link>      
           <Link to='/contact' >   <li className="hover:text-white cursor-pointer">Contact</li></Link> 
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-blue-100">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Cancellation</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-blue-100 text-sm">Email: support@bluestay.com</p>
          <p className="text-blue-100 text-sm">Phone: +91 98765 43210</p>
          <p className="text-blue-100 text-sm">Location: India</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-blue-500 text-center py-4 text-sm text-blue-200">
        © 2026 BlueStay. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;