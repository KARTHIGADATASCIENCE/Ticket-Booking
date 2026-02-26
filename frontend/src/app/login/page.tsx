"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import Link from "next/link";
import { Mail, Lock, Loader2 } from "lucide-react";

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        setMounted(true);
    }, []);

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('username', data.email);
            formData.append('password', data.password);

            const response = await api.post('/api/v1/login/access-token', formData, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });

            if (typeof window !== 'undefined') {
                localStorage.setItem('token', response.data.access_token);
                // Using window.location.href for a more forceful redirection
                window.location.href = '/dashboard';
            }
        } catch (error) {
            console.error(error);
            alert("Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[30%] bg-pink-600/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="z-10 w-full max-w-md p-8 bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
                    <p className="text-gray-400 text-sm mt-2">Sign into your LuxeTickets account</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                        <input
                            {...register("email", { required: true })}
                            type="email"
                            placeholder="Email Address"
                            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-500"
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                        <input
                            {...register("password", { required: true })}
                            type="password"
                            placeholder="Password"
                            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-500"
                        />
                    </div>

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-bold shadow-lg flex items-center justify-center transition-all"
                    >
                        {loading ? <Loader2 className="animate-spin h-5 w-5 mr-2" /> : "Sign In"}
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-400 text-sm">
                    Don't have an account? <Link href="/register" className="text-indigo-400 hover:text-indigo-300">Register here</Link>
                </p>
            </div>
        </div>
    );
}
