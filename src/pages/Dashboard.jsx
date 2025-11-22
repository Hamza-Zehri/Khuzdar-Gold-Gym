import React from 'react';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Users, Banknote, UserPlus, ClipboardCheck, TrendingUp, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { members, fees, attendance, expenses } = useGym();

    // Calculate Stats
    const activeMembers = members.length; // Simplified for now
    const today = new Date().toISOString().split('T')[0];
    const todaysAttendance = attendance.filter(a => a.timestamp.startsWith(today)).length;

    const totalCollectedFees = fees.reduce((sum, fee) => sum + Number(fee.amount), 0);
    const totalExpenses = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

    // Calculate remaining fees (Simplified logic: Assuming 1000/month per member for current month)
    // Real logic would be more complex based on join date and payments
    const estimatedMonthlyRevenue = activeMembers * 1000;
    // This is a placeholder for "Remaining Fees" logic which usually requires specific month tracking

    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-bold text-white">Dashboard</h2>
                <p className="text-gray-400">Welcome back, Admin</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-l-4 border-gold">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-sm">Collected Fees</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{totalCollectedFees.toLocaleString()} PKR</h3>
                        </div>
                        <div className="p-2 bg-gray-800 rounded-lg text-gold">
                            <Banknote size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-red-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-sm">Total Expenses</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{totalExpenses.toLocaleString()} PKR</h3>
                        </div>
                        <div className="p-2 bg-gray-800 rounded-lg text-red-500">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-blue-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-sm">Active Members</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{activeMembers}</h3>
                        </div>
                        <div className="p-2 bg-gray-800 rounded-lg text-blue-500">
                            <Users size={24} />
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-green-500">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-sm">Present Today</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{todaysAttendance}</h3>
                        </div>
                        <div className="p-2 bg-gray-800 rounded-lg text-green-500">
                            <ClipboardCheck size={24} />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Shortcuts */}
            <div>
                <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link to="/members/add">
                        <Button variant="secondary" className="w-full h-24 flex flex-col items-center justify-center space-y-2 hover:border-gold group">
                            <UserPlus size={28} className="text-gray-400 group-hover:text-gold transition-colors" />
                            <span>Add New Member</span>
                        </Button>
                    </Link>

                    <Link to="/attendance">
                        <Button variant="secondary" className="w-full h-24 flex flex-col items-center justify-center space-y-2 hover:border-gold group">
                            <ClipboardCheck size={28} className="text-gray-400 group-hover:text-gold transition-colors" />
                            <span>Mark Attendance</span>
                        </Button>
                    </Link>

                    <Link to="/fees">
                        <Button variant="secondary" className="w-full h-24 flex flex-col items-center justify-center space-y-2 hover:border-gold group">
                            <Banknote size={28} className="text-gray-400 group-hover:text-gold transition-colors" />
                            <span>Collect Fee</span>
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Recent Activity / Newly Joined (Placeholder) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Newly Joined Members">
                    {members.length === 0 ? (
                        <p className="text-gray-500 text-center py-4">No members yet</p>
                    ) : (
                        <div className="space-y-3">
                            {members.slice(-5).reverse().map(member => (
                                <div key={member.id} className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-lg">
                                    <div>
                                        <p className="font-medium text-white">{member.name}</p>
                                        <p className="text-xs text-gray-500">{member.phone}</p>
                                    </div>
                                    <span className="text-xs text-gold border border-gold/30 px-2 py-1 rounded">
                                        {new Date(member.joinDate).toLocaleDateString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                <Card title="Today's Attendance">
                    {todaysAttendance === 0 ? (
                        <p className="text-gray-500 text-center py-4">No attendance marked today</p>
                    ) : (
                        <div className="space-y-3">
                            {attendance
                                .filter(a => a.timestamp.startsWith(today))
                                .slice(-5)
                                .reverse()
                                .map(record => {
                                    const member = members.find(m => m.id === record.memberId);
                                    return (
                                        <div key={record.id} className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-lg">
                                            <div>
                                                <p className="font-medium text-white">{member?.name || 'Unknown'}</p>
                                                <p className="text-xs text-gray-500">{new Date(record.timestamp).toLocaleTimeString()}</p>
                                            </div>
                                            <span className={`text-xs px-2 py-1 rounded ${record.type === 'biometric' ? 'text-cyan-400 bg-cyan-400/10' : 'text-gray-400 bg-gray-800'}`}>
                                                {record.type}
                                            </span>
                                        </div>
                                    );
                                })}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
