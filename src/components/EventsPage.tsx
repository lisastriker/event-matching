import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { User, Calendar, Clock, Users, MapPin, Search } from 'lucide-react';
import { Navigation } from './Navigation';
import { useApp } from './AppContext';
import { toast } from 'sonner@2.0.3';

export function EventsPage() {
  const { events, currentUser, joinEvent } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleJoinClick = (eventId: string) => {
    setSelectedEvent(eventId);
  };

  const handleConfirmJoin = () => {
    if (!currentUser) {
      toast.error('Please login first');
      navigate('/');
      return;
    }

    if (selectedEvent) {
      const event = events.find((e) => e.id === selectedEvent);
      
      if (event?.participants.includes(currentUser.id)) {
        toast.info('You have already joined this event');
      } else if (event && event.participants.length >= event.maxParticipants) {
        toast.error('This event is full');
      } else {
        joinEvent(selectedEvent, currentUser.id);
        toast.success('Successfully joined the event!');
      }
      
      setSelectedEvent(null);
    }
  };

  const filteredEvents = events.filter((event) => {
    const query = searchQuery.toLowerCase();
    return (
      event.title.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query) ||
      event.ownerName.toLowerCase().includes(query)
    );
  });

  const selectedEventData = events.find((e) => e.id === selectedEvent);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-blue-600 mb-2">Discover Activities</h1>
          <p className="text-gray-600">Find events near you and meet new friends</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search by event name, location, or host..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const isFull = event.participants.length >= event.maxParticipants;
            const hasJoined = currentUser && event.participants.includes(currentUser.id);

            return (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="bg-gradient-to-r from-blue-100 to-purple-100 pb-4">
                  <h3 className="text-blue-600">{event.title}</h3>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <User size={18} className="text-blue-600 flex-shrink-0" />
                    <span>{event.ownerName}, {event.ownerAge}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar size={18} className="text-blue-600 flex-shrink-0" />
                    <span>{new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'short',
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock size={18} className="text-blue-600 flex-shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin size={18} className="text-blue-600 flex-shrink-0" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users size={18} className="text-blue-600 flex-shrink-0" />
                    <span>
                      {event.participants.length} / {event.maxParticipants} people
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  {hasJoined ? (
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={() => navigate('/messages')}
                    >
                      View Chat
                    </Button>
                  ) : (
                    <Button
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                      onClick={() => handleJoinClick(event.id)}
                      disabled={isFull}
                    >
                      {isFull ? 'Event Full' : 'Join Now'}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No events found matching your search</p>
          </div>
        )}

        {/* Join Confirmation Dialog */}
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Join Event</DialogTitle>
              <DialogDescription>
                Are you sure you want to join this event?
              </DialogDescription>
            </DialogHeader>
            {selectedEventData && (
              <div className="space-y-3 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-blue-600">{selectedEventData.title}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Calendar size={16} />
                  <span>{new Date(selectedEventData.date).toLocaleDateString()} at {selectedEventData.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin size={16} />
                  <span>{selectedEventData.location}</span>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedEvent(null)}>
                Cancel
              </Button>
              <Button onClick={handleConfirmJoin} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
