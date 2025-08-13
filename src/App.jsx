import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from './components/ui/toaster';
import Header from './components/layout/Header';
import ServicesSection from './components/sections/ServicesSection';
import DestinationsSection from './components/sections/DestinationsSection';
import FeaturesSection from './components/sections/FeaturesSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './components/ui/dialog';
import BookingForm from './components/BookingForm';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleBooking = (serviceId) => {
    setSelectedService(serviceId === 'general' ? null : serviceId);
    setIsBookingOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Fiji Island Transport - Your Gateway to Paradise</title>
        <meta name="description" content="Discover the best transportation services in Fiji. Ferry rides, bus tours, and private taxis to explore the beautiful Fiji islands." />
        <meta property="og:title" content="Fiji Island Transport - Your Gateway to Paradise" />
        <meta property="og:description" content="Discover the best transportation services in Fiji. Ferry rides, bus tours, and private taxis to explore the beautiful Fiji islands." />
      </Helmet>

      <div className="min-h-screen">
        <Header handleBooking={handleBooking} />
        <main>
          <ServicesSection handleBooking={handleBooking} />
          <DestinationsSection />
          <FeaturesSection />
          <ContactSection handleBooking={handleBooking} />
        </main>
        <Footer />
        <Toaster />

        <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
          <DialogContent className="sm:max-w-[425px] md:max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center ocean-gradient text-transparent bg-clip-text">Book Your Fiji Adventure</DialogTitle>
              <DialogDescription className="text-center">
                Complete the form below to secure your transportation in paradise.
              </DialogDescription>
            </DialogHeader>
            <BookingForm 
              selectedService={selectedService} 
              onBookingSuccess={() => setIsBookingOpen(false)} 
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

export default App;
