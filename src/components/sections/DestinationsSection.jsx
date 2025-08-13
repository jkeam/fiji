import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const DestinationsSection = () => {
  const destinations = [
    {
      name: 'Mamanuca Islands',
      description: 'Paradise islands with white sand beaches',
      image: 'Pristine white sand beach with palm trees and turquoise water in Mamanuca Islands'
    },
    {
      name: 'The Coral Coast',
      description: 'Stunning coastline with vibrant reefs',
      image: 'Beautiful view of The Coral Coast in Fiji with turquoise water and lush greenery'
    },
    {
      name: 'Viti Levu',
      description: 'Main island with Suva and Nadi',
      image: 'Beautiful aerial view of Viti Levu island with lush green mountains and crystal clear waters'
    },
    {
      name: 'Yasawa Islands',
      description: 'Remote volcanic islands chain',
      image: 'Dramatic volcanic landscape of Yasawa Islands with emerald waters and rugged cliffs'
    }
  ];

  return (
    <section id="destinations" className="py-20 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Popular Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the most breathtaking locations across the Fiji archipelago
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.name}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                <img 
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  alt={`${destination.name} scenic view`}
                  src="https://images.unsplash.com/photo-1595872018818-97555653a011" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{destination.name}</h3>
                  <p className="text-white/90">{destination.description}</p>

                  <div className="flex items-center mt-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">View Details</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;