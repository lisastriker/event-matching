import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  dateOfBirth: string;
  foodAllergies: string[];
}

interface Event {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerAge: number;
  title: string;
  date: string;
  time: string;
  location: string;
  maxParticipants: number;
  participants: string[];
  status: 'upcoming' | 'completed';
}

interface Message {
  id: string;
  eventId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
}

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  events: Event[];
  addEvent: (event: Event) => void;
  joinEvent: (eventId: string, userId: string) => void;
  messages: Message[];
  addMessage: (message: Message) => void;
  users: User[];
  addUser: (user: User) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      ownerId: 'demo1',
      ownerName: 'Mary Johnson',
      ownerAge: 68,
      title: 'Morning Coffee Chat',
      date: '2025-11-05',
      time: '09:00',
      location: 'Central Park Café',
      maxParticipants: 6,
      participants: ['demo1', 'demo2', 'demo3'],
      status: 'upcoming',
    },
    {
      id: '2',
      ownerId: 'demo2',
      ownerName: 'Robert Chen',
      ownerAge: 72,
      title: 'Fishing at East Coast',
      date: '2025-11-08',
      time: '06:00',
      location: 'East Coast Park Pier',
      maxParticipants: 4,
      participants: ['demo2', 'demo4'],
      status: 'upcoming',
    },
    {
      id: '3',
      ownerId: 'demo3',
      ownerName: 'Linda Martinez',
      ownerAge: 65,
      title: 'Evening Walk & Talk',
      date: '2025-11-06',
      time: '18:00',
      location: 'Botanical Gardens',
      maxParticipants: 8,
      participants: ['demo3', 'demo5', 'demo6', 'demo7'],
      status: 'upcoming',
    },
    {
      id: '4',
      ownerId: 'demo4',
      ownerName: 'James Wilson',
      ownerAge: 70,
      title: 'Book Club Meeting',
      date: '2025-11-10',
      time: '14:00',
      location: 'Community Library',
      maxParticipants: 10,
      participants: ['demo4', 'demo1'],
      status: 'upcoming',
    },
  ]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      eventId: '1',
      senderId: 'demo1',
      senderName: 'Mary Johnson',
      text: 'Looking forward to meeting everyone!',
      timestamp: new Date('2025-11-02T10:00:00'),
    },
    {
      id: '2',
      eventId: '1',
      senderId: 'demo2',
      senderName: 'Robert Chen',
      text: 'Me too! What time should we arrive?',
      timestamp: new Date('2025-11-02T10:15:00'),
    },
    {
      id: '3',
      eventId: '1',
      senderId: 'demo1',
      senderName: 'Mary Johnson',
      text: 'I suggest arriving around 8:50 AM to get a good table.',
      timestamp: new Date('2025-11-02T10:20:00'),
    },
  ]);

  const addEvent = (event: Event) => {
    setEvents((prev) => [...prev, event]);
  };

  const joinEvent = (eventId: string, userId: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId && !event.participants.includes(userId)
          ? { ...event, participants: [...event.participants, userId] }
          : event
      )
    );
  };

  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        events,
        addEvent,
        joinEvent,
        messages,
        addMessage,
        users,
        addUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
