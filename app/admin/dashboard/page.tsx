'use client';

import { CarIcon, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { checkAuth, logout, type User } from "@/lib/auth";

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuth().then(({ authenticated, user }) => {
            if (authenticated && user) {
                setUser(user);
            }
            setIsLoading(false);
        });
    }, []);

    const handleLogout = async () => {
        const success = await logout();
        if (success) {
            router.push('/admin/login');
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="text-slate-600">Loading...</div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="w-full max-w-5xl px-6">
                {/* User Info and Logout */}
                {user && (
                    <div className="mb-8 flex justify-end items-center gap-4">
                        <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-2 shadow-sm border border-slate-200">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 font-semibold text-sm">
                                    {user.email.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div className="text-sm">
                                <p className="font-medium text-slate-800">{user.email}</p>
                                <p className="text-slate-500">Level {user.level}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-sm"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                )}

                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">
                        Admin Dashboard
                    </h1>
                    <p className="text-slate-600">
                        Manage your content and settings
                    </p>
                </div>

                {/* Dashboard Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Edit Users Card */}
                    <div
                        onClick={() => router.push('/admin/dashboard/users')}
                        className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 hover:border-blue-300"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors duration-300">
                                <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">
                                Edit Users
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Manage user accounts and permissions
                            </p>
                        </div>
                    </div>

                    {/* Edit Cars Card */}
                    <div
                        onClick={() => router.push('/admin/dashboard/cars')}
                        className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 hover:border-purple-300"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-500 transition-colors duration-300">
                                <CarIcon size={32} className={"text-purple-600 group-hover:text-white transition-colors duration-300"}/>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">
                                Edit Cars
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Update inventory and vehicle details
                            </p>
                        </div>
                    </div>

                    {/* Edit Featured Card */}
                    <div
                        onClick={() => router.push('/admin/dashboard/featured')}
                        className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 hover:border-amber-300"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors duration-300">
                                <svg className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-800 mb-2">
                                Edit Featured
                            </h3>
                            <p className="text-slate-600 text-sm">
                                Manage featured listings and highlights
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}