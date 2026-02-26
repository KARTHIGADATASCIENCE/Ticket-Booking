"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { Calendar, MapPin, Ticket, Loader2 } from 'lucide-react';

interface Event {
    id: number;
    title: string;
    description: string;
    date: string;
    location: string;
    price: number;
    total_seats: number;
}

export default function DashboardPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const fetchEvents = async () => {
            try {
                const res = await api.get('/api/v1/events/');
                setEvents(res.data);
            } catch (err: any) {
                console.error(err);
                if (err.response?.status === 401 || err.response?.status === 404) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    if (!mounted) return null;

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
            <Loader2 className="animate-spin h-10 w-10 text-indigo-500" />
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <header className="flex justify-between items-center mb-12 max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                    Upcoming Events
                </h1>
                <div className="flex gap-4">
                    <Link href="/my-bookings" className="px-5 py-2 rounded-full border border-gray-700 hover:bg-gray-800 transition-colors text-sm font-medium">
                        My Bookings
                    </Link>
                    <button onClick={() => {
                        if (typeof window !== 'undefined') {
                            localStorage.removeItem('token');
                            window.location.href = '/login';
                        }
                    }} className="px-5 py-2 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors text-sm font-medium">
                        Logout
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {events.map((event) => (
                    <div key={event.id} className="group relative bg-gray-800/50 backdrop-blur border border-gray-700/50 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10">
                        <div className="h-48 bg-gradient-to-br from-indigo-900 to-purple-900 relative overflow-hidden">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                            {/* Decorative Circle */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors"></div>
                        </div>

                        <div className="p-6">
                            <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
                            <p className="text-gray-400 text-sm mb-6 line-clamp-2">{event.description || "The most awaited event of the year. Secure your spot now."}</p>

                            <div className="space-y-3 mb-6 text-gray-300 text-sm">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-indigo-400" />
                                    <span>{new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-purple-400" />
                                    <span>{event.location || "Main Arena"}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Ticket className="h-4 w-4 text-pink-400" />
                                    <span>Starts at ${(event.price / 100).toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href={`/events/${event.id}`} className="block w-full text-center py-3 rounded-xl bg-white/5 hover:bg-indigo-600 font-bold border border-white/10 hover:border-transparent transition-all shadow-lg hover:shadow-indigo-500/25">
                                Book Tickets
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
