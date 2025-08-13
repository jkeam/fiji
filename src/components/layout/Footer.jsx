import React from 'react';
import { Anchor } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Anchor className="w-8 h-8 text-cyan-400" />
              <span className="text-2xl font-bold">Fiji Transport</span>
            </div>
            <p className="text-gray-400">
              Your trusted partner for exploring the beautiful islands of Fiji with comfort and style.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Services</span>
            <ul className="space-y-2 text-gray-400">
              <li>Ferry Services</li>
              <li>Bus Tours</li>
              <li>Private Taxi</li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Destinations</span>
            <ul className="space-y-2 text-gray-400">
              <li>Viti Levu</li>
              <li>Vanua Levu</li>
              <li>Mamanuca Islands</li>
              <li>Yasawa Islands</li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact</span>
            <ul className="space-y-2 text-gray-400">
              <li>+679 123 4567</li>
              <li>info@fijitransport.com</li>
              <li>Suva, Fiji</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Fiji Transport. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;