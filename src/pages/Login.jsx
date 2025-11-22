import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Lock, User } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useGym();
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (login(formData.username, formData.password)) {
            navigate('/');
        } else {
            setError('Invalid username or password');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFD700] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="w-full max-w-md p-4 relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#D4AF37] tracking-wider mb-2">
                        KHUZDAR<br />GOLD GYM
                    </h1>
                    <p className="text-gray-400">Admin Portal</p>
                </div>

                <Card className="backdrop-blur-xl bg-black/40 border-white/10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Username"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="Enter username"
                            required
                            icon={User}
                        />

                        <Input
                            label="Password"
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Enter password"
                            required
                            icon={Lock}
                            error={error}
                        />

                        <Button type="submit" className="w-full py-3 text-lg" isLoading={isLoading}>
                            Sign In
                        </Button>
                    </form>
                </Card>

                <p className="text-center text-gray-600 text-sm mt-8">
                    &copy; 2025 Khuzdar Gold Gym. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Login;
