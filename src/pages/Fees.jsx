import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table, { TableRow, TableCell } from '../components/ui/Table';

import { Banknote, Search, CheckCircle, XCircle, Trash2 } from 'lucide-react';

const Fees = () => {
    const { members, fees, addFee, removeFee } = useGym();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMember, setSelectedMember] = useState(null);
    const [amount, setAmount] = useState('');
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM

    const handleCollectFee = (e) => {
        e.preventDefault();
        if (!selectedMember || !amount) return;

        addFee({
            memberId: selectedMember.id,
            memberName: selectedMember.name,
            amount: parseFloat(amount),
            month: selectedMonth,
            status: 'Paid'
        });

        setAmount('');
        setSelectedMember(null);
    };

    const getFeeStatus = (memberId, month) => {
        const fee = fees.find(f => f.memberId === memberId && f.month === month);
        return fee ? { status: 'Paid', date: fee.date, amount: fee.amount, id: fee.id } : { status: 'Unpaid' };
    };

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Fee Management</h2>
                    <p className="text-gray-400">Collect and track member fees</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Collection Form */}
                <div className="lg:col-span-1">
                    <Card title="Collect Fee">
                        <form onSubmit={handleCollectFee} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Select Member</label>
                                <select
                                    className="w-full px-4 py-2 rounded-lg bg-[#1f1f1f] border border-gray-700 text-white focus:outline-none focus:border-gold"
                                    value={selectedMember?.id || ''}
                                    onChange={(e) => setSelectedMember(members.find(m => m.id === e.target.value))}
                                    required
                                >
                                    <option value="">-- Select Member --</option>
                                    {members.map(m => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Month</label>
                                <input
                                    type="month"
                                    className="w-full px-4 py-2 rounded-lg bg-[#1f1f1f] border border-gray-700 text-white focus:outline-none focus:border-gold"
                                    value={selectedMonth}
                                    onChange={(e) => setSelectedMonth(e.target.value)}
                                    required
                                />
                            </div>

                            <Input
                                label="Amount (PKR)"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="e.g. 2000"
                                required
                            />

                            <Button type="submit" className="w-full" disabled={!selectedMember}>
                                <Banknote size={18} className="mr-2" />
                                Record Payment
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* Status List */}
                <div className="lg:col-span-2">
                    <Card>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gold">Fee Status ({selectedMonth})</h3>
                            <div className="relative w-64">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={16} />
                                <Input
                                    placeholder="Search member..."
                                    className="pl-10 mb-0 py-1 text-sm"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <Table headers={['Member', 'Status', 'Amount', 'Date', 'Actions']}>
                            {filteredMembers.map(member => {
                                const { status, date, amount, id } = getFeeStatus(member.id, selectedMonth);
                                const isPaid = status === 'Paid';

                                return (
                                    <TableRow key={member.id}>
                                        <TableCell>
                                            <div className="font-medium text-white">{member.name}</div>
                                            <div className="text-xs text-gray-500">{member.phone}</div>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isPaid ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
                                                }`}>
                                                {isPaid ? <CheckCircle size={12} className="mr-1" /> : <XCircle size={12} className="mr-1" />}
                                                {status}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            {isPaid ? `${amount} PKR` : '-'}
                                        </TableCell>
                                        <TableCell>
                                            {isPaid ? new Date(date).toLocaleDateString() : '-'}
                                        </TableCell>
                                        <TableCell>
                                            {isPaid && (
                                                <Button
                                                    variant="ghost"
                                                    className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2"
                                                    onClick={() => removeFee(id)}
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </Table>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Fees;
