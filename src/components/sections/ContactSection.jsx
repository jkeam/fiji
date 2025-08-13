import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Calendar } from 'lucide-react';

const ContactSection = ({ handleBooking }) => {
  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Ready for Your Fiji Adventure?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Contact us today to plan your perfect island transportation experience
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-6"
            >
              <a href="tel:+6795856547" className="flex flex-col items-center justify-center h-full">
                <Phone className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-800 mb-2">Call Us</h3>
                <p className="text-gray-600">+679 585 6547</p>
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-6"
            >
              <a href="mailto:info@fijitransportation.com" className="flex flex-col items-center justify-center h-full">
                <Mail className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-800 mb-2">Email Us</h3>
                <p className="text-gray-600">info@fijitransportation.com</p>
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-6 cursor-pointer"
              onClick={() => handleBooking(null)}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-800 mb-2">Book Online</h3>
                <p className="text-gray-600">24/7 Booking</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;