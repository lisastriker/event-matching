import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar, Clock, MapPin, Users, Type } from 'lucide-react';
import { useApp } from './AppContext';
import { toast } from 'sonner@2.0.3';
import { Navigation } from './Navigation';

export function CreateEvent() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');
  const navigate = useNavigate();
  const { currentUser, addEvent } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !date || !time || !location || !maxParticipants) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!currentUser) {
      toast.error('Please login first');
      navigate('/');
      return;
    }

    const calculateAge = (birthDate: string) => {
      const today = new Date();
      const birth = new Date(birthDate);
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      return age;
    };

    const newEvent = {
      id: 'event-' + Date.now(),
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAge: calculateAge(currentUser.dateOfBirth),
      title,
      date,
      time,
      location,
      maxParticipants: parseInt(maxParticipants),
      participants: [currentUser.id],
      status: 'upcoming' as const,
    };

    addEvent(newEvent);
    toast.success('Event created successfully!');
    navigate('/events');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 text-white">
            <h1>Host an Activity</h1>
            <p className="text-blue-100 mt-1">Create an event and invite others to join</p>
          </div>

          <div className="p-6 md:p-10">
            {/* Map Placeholder */}
            <div className="mb-8">
              <Label className="flex items-center gap-2 mb-3">
                <MapPin size={18} className="text-blue-600" />
                Select Location on Map
              </Label>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127514.48155044406!2d103.70915!3d1.3521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da11238a8b9375%3A0x887869cf52abf5c4!2sSingapore!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Event Location Map"
                ></iframe>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2">
                  <Type size={18} className="text-blue-600" />
                  Event Name / Type
                </Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="e.g., Coffee Meetup, Fishing Trip, Book Club"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="flex items-center gap-2">
                    <Calendar size={18} className="text-blue-600" />
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-12"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="flex items-center gap-2">
                    <Clock size={18} className="text-blue-600" />
                    Time
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin size={18} className="text-blue-600" />
                  Location
                </Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="e.g., Central Park Café, 123 Main St"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxParticipants" className="flex items-center gap-2">
                  <Users size={18} className="text-blue-600" />
                  Maximum Number of People
                </Label>
                <Input
                  id="maxParticipants"
                  type="number"
                  placeholder="e.g., 6"
                  value={maxParticipants}
                  onChange={(e) => setMaxParticipants(e.target.value)}
                  className="h-12"
                  min="2"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              >
                Create Event
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
