import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Ship, Bus, Car } from 'lucide-react';
import { cn } from '../lib/utils.js';
import { Button } from '../components/ui/button';
import { Calendar } from '../components/ui/calendar';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useToast } from '../components/ui/use-toast';

const transportServices = [
  { id: 'ferry', title: 'Island Ferry Services', icon: Ship },
  { id: 'bus', title: 'Local Bus Tours', icon: Bus },
  { id: 'taxi', title: 'Private Taxi Service', icon: Car },
];

const BookingForm = ({ selectedService, onBookingSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    passengers: 1,
    service: '',
    date: new Date(),
  });
  const { toast } = useToast();

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, service: value }));
  };

  const handleDateChange = (date) => {
    setFormData((prev) => ({ ...prev, date }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.service || !formData.date) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Please fill out all required fields.',
      });
      return;
    }

    const serviceTitle = transportServices.find(s => s.id === formData.service)?.title || 'Unknown Service';
    const subject = `New Booking Request: ${serviceTitle}`;
    const body = `
      Bula!
      
      A new booking request has been submitted:
      
      - Service: ${serviceTitle}
      - Name: ${formData.name}
      - Email: ${formData.email}
      - Number of Passengers: ${formData.passengers}
      - Requested Date: ${format(formData.date, 'PPP')}
      
      Please contact the customer to confirm the booking.
      
      Vinaka!
    `;
    
    const mailtoLink = `mailto:info@fijitransportation.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    toast({
      title: 'Redirecting to Email Client! 📧',
      description: `Your booking details are ready to be sent.`,
    });

    if (onBookingSuccess) {
      onBookingSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="service">Service</Label>
        <Select onValueChange={handleSelectChange} value={formData.service} required>
          <SelectTrigger>
            <SelectValue placeholder="Select a transport service" />
          </SelectTrigger>
          <SelectContent>
            {transportServices.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                <div className="flex items-center">
                  <service.icon className="mr-2 h-4 w-4" />
                  {service.title}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" placeholder="Bula Vinaka" value={formData.name} onChange={handleInputChange} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="paradise@fiji.com" value={formData.email} onChange={handleInputChange} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="passengers">Passengers</Label>
          <Input id="passengers" type="number" min="1" value={formData.passengers} onChange={handleInputChange} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="date">Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !formData.date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.date ? format(formData.date, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.date}
                onSelect={handleDateChange}
                initialFocus
                disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
        Proceed to Booking
      </Button>
    </form>
  );
};

export default BookingForm;
