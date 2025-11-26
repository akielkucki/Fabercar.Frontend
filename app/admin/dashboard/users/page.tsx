'use client';

import React, { useEffect, useState } from 'react';
import {
    Users as UsersIcon,
    Plus,
    Search,
    Edit2,
    Trash2,
    X,
    Save,
    Mail,
    Shield,
    ArrowLeft,
    Loader2,
    Eye,
    EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { getAllUsers, createUser, updateUser, deleteUser, type User, type UserFormData } from '@/lib/users';

export default function UsersPanelPage() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState<UserFormData>({
        email: '',
        password: '',
        level: 1,
    });

    // ---------- CRUD API HANDLERS ----------
    async function loadUsers() {
        try {
            setIsLoading(true);
            setError('');
            const data = await getAllUsers();
            setUsers(data);
            console.log('users data', data);
        } catch (err) {
            setError('Failed to load users');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    async function handleCreateUser() {
        try {
            setIsSaving(true);
            setError('');

            // Validate password for new users
            if (!formData.password || formData.password.length < 6) {
                setError('Password must be at least 6 characters');
                return;
            }

            await createUser(formData);
            await loadUsers();
            setIsModalOpen(false);
        } catch (err) {
            setError('Failed to create user');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }

    async function handleUpdateUser() {
        if (!editingUser) return;

        try {
            setIsSaving(true);
            setError('');
            const userId = editingUser.userId;
            if (!userId) throw new Error('User ID not found');

            // Only include password if it was changed
            const updateData: Partial<UserFormData> = {
                email: formData.email,
                level: formData.level,
            };

            if (formData.password && formData.password.length > 0) {
                if (formData.password.length < 6) {
                    setError('Password must be at least 6 characters');
                    return;
                }
                updateData.password = formData.password;
            }

            await updateUser(String(userId), updateData);
            await loadUsers();
            setIsModalOpen(false);
        } catch (err) {
            setError('Failed to update user');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }

    async function handleDeleteUser(userId: string) {
        if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

        try {
            await deleteUser(String(userId));
            await loadUsers();
        } catch (err) {
            setError('Failed to delete user');
            console.error(err);
        }
    }

    // ---------- LOAD ON MOUNT ----------
    useEffect(() => {
        loadUsers();
    }, []);

    // ---------- SEARCH FILTER ----------
    const filteredUsers = users.filter(
        (user) =>
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.userId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // ---------- OPEN ADD ----------
    const handleAdd = () => {
        setEditingUser(null);
        setFormData({
            email: '',
            password: '',
            level: 1,
        });
        setShowPassword(false);
        setIsModalOpen(true);
    };

    // ---------- OPEN EDIT ----------
    const handleEdit = (user: User) => {
        setEditingUser(user);
        setFormData({
            email: user.email,
            password: '', // Don't pre-fill password
            level: user.level,
        });
        setShowPassword(false);
        setIsModalOpen(true);
    };

    // ---------- FORM SUBMIT ----------
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        if (editingUser) await handleUpdateUser();
        else await handleCreateUser();
    };

    // ---------- INPUT HANDLER ----------
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        // Handle level as number
        if (name === 'level') {
            setFormData((prev) => ({
                ...prev,
                level: Number(value) || 1,
            }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // ---------- LEVEL BADGE ----------
    const getLevelBadge = (level: number) => {
        const badges = {
            1: { text: 'Level 1', color: 'bg-slate-100 text-slate-700' },
            2: { text: 'Level 2', color: 'bg-blue-100 text-blue-700' },
            3: { text: 'Level 3', color: 'bg-purple-100 text-purple-700' },
        };
        const badge = badges[level as keyof typeof badges] || badges[1];
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
                {badge.text}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* HEADER */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <button
                                onClick={() => router.push('/admin/dashboard')}
                                className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                Back to Dashboard
                            </button>
                            <h1 className="text-4xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                                <UsersIcon className="w-10 h-10 text-blue-600" />
                                Manage Users
                            </h1>
                            <p className="text-slate-600">Add, edit, or remove user accounts and permissions.</p>
                        </div>

                        <button
                            onClick={handleAdd}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
                        >
                            <Plus className="w-5 h-5" />
                            Add New User
                        </button>
                    </div>

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* SEARCH BAR */}
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by email or user ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 bg-white"
                        />
                    </div>
                </div>

                {/* LOADING STATE */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                        <span className="ml-3 text-slate-600">Loading users...</span>
                    </div>
                ) : (
                    <>
                        {/* USERS GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredUsers.map((user, index) => (
                                    <motion.div
                                        key={user.userId}
                                        layout
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{
                                            duration: 0.3,
                                            delay: index * 0.04,
                                            layout: {
                                                type: 'spring',
                                                stiffness: 350,
                                                damping: 25,
                                            },
                                        }}
                                        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 group"
                                    >
                                        {/* USER HEADER */}
                                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6">
                                            <div className="flex items-center justify-center mb-3">
                                                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                                    {user.email.charAt(0).toUpperCase()}
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                {getLevelBadge(user.level)}
                                            </div>
                                        </div>

                                        {/* USER DETAILS */}
                                        <div className="p-6">
                                            <div className="mb-4">
                                                <div className="flex items-center gap-2 text-slate-600 mb-2">
                                                    <Mail className="w-4 h-4 text-slate-400" />
                                                    <span className="text-sm font-medium break-all">{user.email}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600 mb-2">
                                                    <Shield className="w-4 h-4 text-slate-400" />
                                                    <span className="text-sm">Permission Level: {user.level}</span>
                                                </div>
                                            </div>

                                            <div className="text-xs text-slate-400 mb-4">
                                                <p>ID: {user.userId}</p>
                                                <p>Created: {new Date(user.createdAt).toLocaleDateString()}</p>
                                            </div>

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="flex-1 bg-slate-100 hover:bg-blue-600 hover:text-white py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                                                >
                                                    <Edit2 className="w-4 h-4" /> Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteUser(user.userId)}
                                                    className="flex-1 bg-slate-100 hover:bg-red-600 hover:text-white py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                                                >
                                                    <Trash2 className="w-4 h-4" /> Delete
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* EMPTY STATE */}
                        {filteredUsers.length === 0 && (
                            <div className="text-center py-16">
                                <UsersIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-slate-600 mb-2">
                                    No users found
                                </h3>
                                <p className="text-slate-500">
                                    {searchQuery ? 'Try adjusting your search.' : 'Add your first user to get started.'}
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <UsersIcon className="w-7 h-7 text-blue-600" />
                                {editingUser ? 'Edit User' : 'Add New User'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-6 h-6 text-slate-600" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">
                                    <Mail className="inline w-4 h-4 mr-1" />
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="user@example.com"
                                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                                />
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">
                                    Password {editingUser && <span className="text-slate-400 font-normal">(leave blank to keep current)</span>}
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required={!editingUser}
                                        placeholder={editingUser ? 'Enter new password to change' : 'Minimum 6 characters'}
                                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {!editingUser && (
                                    <p className="text-xs text-slate-500 mt-1">Password must be at least 6 characters</p>
                                )}
                            </div>

                            {/* PERMISSION LEVEL */}
                            <div>
                                <label className="block text-sm font-semibold mb-1">
                                    <Shield className="inline w-4 h-4 mr-1" />
                                    Permission Level
                                </label>
                                <select
                                    name="level"
                                    value={formData.level}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                                >
                                    <option value={1}>Level 1 - Basic Access</option>
                                    <option value={2}>Level 2 - Admin Access</option>
                                    <option value={3}>Level 3 - Super Admin</option>
                                </select>
                                <p className="text-xs text-slate-500 mt-1">
                                    Higher levels grant more permissions. Level 2+ can manage cars.
                                </p>
                            </div>

                            {/* INFO BOX */}
                            {editingUser && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <p className="text-sm text-blue-800">
                                        <strong>User ID:</strong> {editingUser.userId}
                                    </p>
                                    <p className="text-sm text-blue-800">
                                        <strong>Created:</strong> {new Date(editingUser.createdAt).toLocaleString()}
                                    </p>
                                    <p className="text-sm text-blue-800">
                                        <strong>Last Updated:</strong> {new Date(editingUser.updatedAt).toLocaleString()}
                                    </p>
                                </div>
                            )}

                            {/* ACTIONS */}
                            <div className="flex gap-3 pt-6 border-t">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSaving ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5" />
                                            {editingUser ? 'Update User' : 'Create User'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
