import React from 'react';
import { motion } from 'framer-motion';
import { Ship, Bus, Car, Clock } from 'lucide-react';
import { Button } from '../../components/ui/button';

const ServicesSection = ({ handleBooking }) => {
  const transportServices = [
    {
      id: 'ferry',
      title: 'Island Ferry Services',
      icon: Ship,
      description: 'Comfortable inter-island ferry connections',
      price: 'From $25',
      duration: '1-3 hours',
      gradient: 'ocean-gradient'
    },
    {
      id: 'bus',
      title: 'Local Bus Tours',
      icon: Bus,
      description: 'Scenic bus tours around the islands',
      price: 'From $15',
      duration: '2-6 hours',
      gradient: 'tropical-gradient'
    },
    {
      id: 'taxi',
      title: 'Private Taxi Service',
      icon: Car,
      description: 'Door-to-door private transportation',
      price: 'From $35',
      duration: 'Flexible',
      gradient: 'sunset-gradient'
    }
  ];

  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Transportation Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our premium transportation options designed for every type of traveler
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {transportServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="glass-effect rounded-2xl p-6 h-full shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className={`${service.gradient} w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                  <div className="flex items-center text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    <span className="text-sm">{service.duration}</span>
                  </div>
                </div>

                <Button
                  onClick={() => handleBooking(service.id)}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
