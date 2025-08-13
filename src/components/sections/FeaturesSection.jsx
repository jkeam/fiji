import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Users } from 'lucide-react';

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose Fiji Transport?
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="ocean-gradient w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Service</h3>
                  <p className="text-gray-600">Luxury transportation with experienced local guides and modern vehicles.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="sunset-gradient w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Always On Time</h3>
                  <p className="text-gray-600">Reliable schedules and punctual service to make the most of your vacation.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="tropical-gradient w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Local Expertise</h3>
                  <p className="text-gray-600">Native Fijian drivers and guides who know every hidden gem.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                className="w-full h-96 object-cover"
                alt="Happy tourists enjoying Fiji transportation services"
               src="https://images.unsplash.com/photo-1690413994541-89f0752d8f8e" />

              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-6 -left-6 glass-effect rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-gray-600">Happy Travelers</div>
            </motion.div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 glass-effect rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-green-600">15+</div>
              <div className="text-sm text-gray-600">Islands Covered</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;