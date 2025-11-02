import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, MapPin, Users, MessageCircle } from 'lucide-react';
import { Navigation } from './Navigation';
import { useApp } from './AppContext';

export function MyEventsPage() {
  const { currentUser, events } = useApp();
  const navigate = useNavigate();

  const userEvents = events.filter(
    (event) => currentUser && event.participants.includes(currentUser.id)
  );

  const hostedEvents = userEvents.filter((event) => event.ownerId === currentUser?.id);
  const joinedEvents = userEvents.filter((event) => event.ownerId !== currentUser?.id);

  const renderEventCard = (event: any, isHost: boolean) => (
    <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="bg-gradient-to-r from-blue-100 to-purple-100 pb-4">
        <div className="flex justify-between items-start">
          <h3 className="text-blue-600">{event.title}</h3>
          <Badge
            variant={event.status === 'upcoming' ? 'default' : 'secondary'}
            className={event.status === 'upcoming' ? 'bg-green-600' : ''}
          >
            {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
          </Badge>
        </div>
        {isHost && (
          <Badge variant="outline" className="w-fit mt-2 border-blue-600 text-blue-600">
            Host
          </Badge>
        )}
      </CardHeader>
      <CardContent className="pt-6 space-y-3">
        <div className="flex items-center gap-2 text-gray-700">
          <Calendar size={18} className="text-blue-600 flex-shrink-0" />
          <span>
            {new Date(event.date).toLocaleDateString('en-US', {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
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
            {event.participants.length} / {event.maxParticipants} attendees
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={() => navigate('/messages')}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
        >
          <MessageCircle size={18} className="mr-2" />
          View Chat
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-blue-600 mb-2">My Events</h1>
          <p className="text-gray-600">View and manage your activities</p>
        </div>

        {userEvents.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-lg">
            <p className="text-gray-600 mb-4">You haven't joined any events yet</p>
            <Button
              onClick={() => navigate('/events')}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
            >
              Browse Events
            </Button>
          </div>
        ) : (
          <>
            {/* Hosted Events */}
            {hostedEvents.length > 0 && (
              <div className="mb-10">
                <h2 className="text-blue-600 mb-4">Events I'm Hosting</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hostedEvents.map((event) => renderEventCard(event, true))}
                </div>
              </div>
            )}

            {/* Joined Events */}
            {joinedEvents.length > 0 && (
              <div>
                <h2 className="text-blue-600 mb-4">Events I've Joined</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {joinedEvents.map((event) => renderEventCard(event, false))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
