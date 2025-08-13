import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, Waves, Sun, Palmtree as Palm } from 'lucide-react';
import { Button } from '../../components/ui/button';

const Header = ({ handleBooking }) => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden"
    >
      <div className="absolute inset-0 ocean-gradient"></div>
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="absolute top-10 left-10 floating-animation">
        <Palm className="w-8 h-8 text-white/30" />
      </div>
      <div className="absolute top-20 right-20 floating-animation" style={{ animationDelay: '2s' }}>
        <Waves className="w-6 h-6 text-white/30" />
      </div>
      <div className="absolute bottom-10 left-1/4 floating-animation" style={{ animationDelay: '4s' }}>
        <Sun className="w-10 h-10 text-white/20" />
      </div>

      <nav className="relative z-10 flex justify-between items-center p-6">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center space-x-3"
        >
          <Anchor className="w-8 h-8 text-white" />
          <span className="text-2xl font-bold text-white">Fiji Transport</span>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="hidden md:flex space-x-6"
        >
          <a href="#services" className="text-white hover:text-cyan-200 transition-colors">Services</a>
          <a href="#destinations" className="text-white hover:text-cyan-200 transition-colors">Destinations</a>
          <a href="#contact" className="text-white hover:text-cyan-200 transition-colors">Contact</a>
        </motion.div>
      </nav>

      <div className="relative z-10 text-center py-20 px-6">
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Explore Fiji
          <span className="block text-cyan-200">In Paradise</span>
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
        >
          Your trusted partner for island transportation. From ferry rides to private taxis,
          we'll get you to every corner of this tropical paradise.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <Button
            onClick={() => handleBooking('general')}
            className="bg-white text-blue-600 hover:bg-cyan-50 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Your Journey
          </Button>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
