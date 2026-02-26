"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Loader2, Calendar, MapPin, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MyBookingsPage() {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const fetchBookings = async () => {
            try {
                const res = await api.get('/api/v1/bookings/me');
                setBookings(res.data);
            } catch (err) {
                console.error("Failed to fetch bookings");
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (!mounted) return null;

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
            <Loader2 className="animate-spin h-10 w-10 text-indigo-500" />
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400 text-center">My Tickets</h1>

            <div className="max-w-4xl mx-auto space-y-6">
                {bookings.map((booking, index) => (
                    <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex flex-col md:flex-row bg-gray-800/50 border border-gray-700/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-emerald-500/10 transition-all hover:-translate-y-1"
                    >
                        {/* Left Ticket Stub */}
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-800 p-6 flex flex-col justify-center items-center text-center w-full md:w-32 relative border-r border-dashed border-white/20">
                            <span className="text-3xl font-bold font-mono">{booking.seat_id}</span>
                            <span className="text-xs uppercase tracking-widest mt-2 opacity-70">Seat</span>

                            <div className="absolute -top-3 -right-3 w-6 h-6 bg-gray-900 rounded-full"></div>
                            <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-gray-900 rounded-full"></div>
                        </div>

                        {/* Right Ticket Details */}
                        <div className="p-6 flex-1 flex flex-col justify-center">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">Concert Ticket #{booking.id}</h3>
                                    <p className="text-green-400 text-sm font-medium uppercase tracking-wide">Confirmed</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>Date: {new Date(booking.booking_time).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Ticket className="h-4 w-4" />
                                    <span>Event ID: {booking.event_id}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {bookings.length === 0 && (
                    <div className="text-center text-gray-500 py-12">
                        <p>No tickets found. <Link href="/dashboard" className="text-indigo-400 underline">Book your first event!</Link></p>
                    </div>
                )}
            </div>
        </div>
    );
}
