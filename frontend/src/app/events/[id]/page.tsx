"use client";

import { useEffect, useState, use } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Loader2, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const generateSeats = (totalSeats: number) => {
    const seats = [];
    const rows = "ABCDEFGHIJ";
    for (let i = 0; i < totalSeats; i++) {
        const row = rows[Math.floor(i / 10) % rows.length];
        const number = (i % 10) + 1;
        seats.push({
            id: `${row}${number}`,
            row,
            number,
            status: Math.random() > 0.8 ? 'booked' : 'available'
        });
    }
    return seats;
};

export default function EventBookingPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id: eventId } = use(params);

    const [event, setEvent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);
    const [seats, setSeats] = useState<any[]>([]);
    const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        setMounted(true);
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/api/v1/events/${eventId}`);
                setEvent(res.data);
                setSeats(generateSeats(res.data.total_seats));
            } catch (err: any) {
                console.error("Failed to load event");
                if (err.response?.status === 401 || err.response?.data?.detail === "User not found") {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }
            } finally {
                setLoading(false);
            }
        };
        if (eventId) fetchEvent();
    }, [eventId]);

    if (!mounted) return null;

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
            <Loader2 className="animate-spin h-10 w-10 text-indigo-500" />
        </div>
    );

    const handleBook = async () => {
        if (!selectedSeat) return;
        setBookingLoading(true);
        try {
            await api.post('/api/v1/bookings/', {
                event_id: eventId,
                seat_number: selectedSeat
            });
            alert(`Success! Seat ${selectedSeat} booked. Check your email.`);
            router.push('/dashboard');
        } catch (err: any) {
            const detail = err.response?.data?.detail || "Booking failed.";
            alert(detail);
            if (err.response?.status === 401 || detail === "User not found") {
                localStorage.removeItem('token');
                window.location.href = '/login';
            } else {
                window.location.reload();
            }
        } finally {
            setBookingLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8 flex flex-col md:flex-row gap-8">
            {/* Left Panel: Event Info */}
            <div className="w-full md:w-1/3">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-8 bg-gray-800/50 border border-gray-700/50 rounded-2xl sticky top-8"
                >
                    <h1 className="text-3xl font-bold mb-4">{event?.title}</h1>
                    <p className="text-gray-400 mb-6">{event?.description}</p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-gray-300">
                            <Calendar className="h-5 w-5 text-indigo-400" />
                            <span>{new Date(event?.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                            <MapPin className="h-5 w-5 text-pink-400" />
                            <span>{event?.location}</span>
                        </div>
                    </div>

                    <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-gray-400">Selected Seat</span>
                            <span className="text-xl font-bold text-white">{selectedSeat || "-"}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-400">Total Price</span>
                            <span className="text-2xl font-bold text-green-400">${(event?.price / 100).toFixed(2)}</span>
                        </div>

                        <button
                            disabled={!selectedSeat || bookingLoading}
                            onClick={handleBook}
                            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                        >
                            {bookingLoading ? <Loader2 className="animate-spin h-5 w-5" /> : "Confirm Booking"}
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Right Panel: Seat Map */}
            <div className="w-full md:w-2/3 bg-gray-800/20 rounded-2xl p-8 border border-gray-800 overflow-x-auto">
                <div className="flex justify-center mb-12">
                    <div className="w-2/3 h-4 bg-gradient-to-b from-indigo-500/20 to-transparent rounded-t-full relative">
                        <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 text-gray-500 text-xs tracking-[0.5em] uppercase">Stage</div>
                    </div>
                </div>

                <div className="grid grid-cols-10 gap-3 min-w-[600px] max-w-2xl mx-auto">
                    {seats.map((seat) => (
                        <button
                            key={seat.id}
                            disabled={seat.status === 'booked'}
                            onClick={() => setSelectedSeat(seat.id)}
                            className={`
                        h-10 w-10 rounded-lg text-xs font-medium transition-all transform hover:scale-110 flex items-center justify-center
                        ${seat.status === 'booked' ? 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-50' : ''}
                        ${seat.status === 'available' && selectedSeat !== seat.id ? 'bg-gray-800 hover:bg-indigo-500/50 border border-gray-600 text-gray-300' : ''}
                        ${selectedSeat === seat.id ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.6)] font-bold scale-110 ring-2 ring-green-400 ring-offset-2 ring-offset-gray-900' : ''}
                    `}
                        >
                            {seat.id}
                        </button>
                    ))}
                </div>

                <div className="flex justify-center gap-8 mt-12 text-sm text-gray-400">
                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-800 border border-gray-600 rounded"></div> Available</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-500 rounded shadow-[0_0_10px_rgba(34,197,94,0.4)]"></div> Selected</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-700 rounded opacity-50"></div> Booked</div>
                </div>
            </div>
        </div>
    );
}
