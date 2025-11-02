import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader } from './ui/card';
import { Send, Users } from 'lucide-react';
import { Navigation } from './Navigation';
import { useApp } from './AppContext';
import { toast } from 'sonner@2.0.3';

export function MessagesPage() {
  const { currentUser, events, messages, addMessage } = useApp();
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Get events that user has joined
  const userEvents = events.filter(
    (event) => currentUser && event.participants.includes(currentUser.id)
  );

  // Auto-select first event if none selected
  useEffect(() => {
    if (userEvents.length > 0 && !selectedEventId) {
      setSelectedEventId(userEvents[0].id);
    }
  }, [userEvents, selectedEventId]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedEventId]);

  const selectedEvent = events.find((e) => e.id === selectedEventId);
  const eventMessages = messages.filter((m) => m.eventId === selectedEventId);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageText.trim()) return;
    if (!currentUser || !selectedEventId) {
      toast.error('Please login first');
      return;
    }

    const newMessage = {
      id: 'msg-' + Date.now(),
      eventId: selectedEventId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: messageText,
      timestamp: new Date(),
    };

    addMessage(newMessage);
    setMessageText('');
  };

  if (userEvents.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navigation />
        <div className="max-w-7xl mx-auto py-8 px-4">
          <div className="text-center py-12">
            <p className="text-gray-600">You haven't joined any events yet.</p>
            <p className="text-gray-500 mt-2">Join an event to start chatting with other participants!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid md:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
          {/* Sidebar - Event List */}
          <div className="md:col-span-1 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 text-white">
              <h3>Your Events</h3>
            </div>
            <div className="flex-1 overflow-y-auto">
              {userEvents.map((event) => (
                <button
                  key={event.id}
                  onClick={() => setSelectedEventId(event.id)}
                  className={`w-full p-4 text-left border-b hover:bg-blue-50 transition-colors ${
                    selectedEventId === event.id ? 'bg-blue-100' : ''
                  }`}
                >
                  <p className="text-blue-600 mb-1">{event.title}</p>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users size={14} />
                    <span>{event.participants.length} members</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="md:col-span-3 bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
            {/* Chat Header */}
            {selectedEvent && (
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 text-white">
                <h3>{selectedEvent.title}</h3>
                <p className="text-blue-100 text-sm mt-1">
                  {selectedEvent.participants.length} participants • {selectedEvent.location}
                </p>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {eventMessages.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                eventMessages.map((message) => {
                  const isOwnMessage = currentUser?.id === message.senderId;
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs md:max-w-md rounded-2xl p-3 ${
                          isOwnMessage
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                            : 'bg-white shadow-md'
                        }`}
                      >
                        {!isOwnMessage && (
                          <p className="text-blue-600 mb-1 text-sm">{message.senderName}</p>
                        )}
                        <p className={isOwnMessage ? 'text-white' : 'text-gray-800'}>
                          {message.text}
                        </p>
                        <p
                          className={`text-xs mt-1 ${
                            isOwnMessage ? 'text-blue-100' : 'text-gray-500'
                          }`}
                        >
                          {new Date(message.timestamp).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 h-12"
                />
                <Button
                  type="submit"
                  className="h-12 px-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                >
                  <Send size={20} />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
