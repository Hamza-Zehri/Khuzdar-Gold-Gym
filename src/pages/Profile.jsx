import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Lock, Save, User } from 'lucide-react';

const Profile = () => {
    const { user, changePassword } = useGym();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (newPassword.length < 4) {
            setError('Password must be at least 4 characters');
            return;
        }

        changePassword(newPassword);
        setMessage('Password updated successfully');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-white">Admin Profile</h2>

            <Card title="Account Details">
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FFD700] to-[#D4AF37] flex items-center justify-center text-black font-bold text-2xl">
                        {user?.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Username</p>
                        <p className="text-xl font-bold text-white">{user?.username}</p>
                    </div>
                </div>
            </Card>

            <Card title="Change Password">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="New Password"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        icon={Lock}
                    />
                    <Input
                        label="Confirm Password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        icon={Lock}
                        error={error}
                    />

                    {message && (
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-sm">
                            {message}
                        </div>
                    )}

                    <div className="flex justify-end">
                        <Button type="submit">
                            <Save size={18} className="mr-2" />
                            Update Password
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Profile;
