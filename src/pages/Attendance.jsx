import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table, { TableRow, TableCell } from '../components/ui/Table';
import { ClipboardCheck, Search, Fingerprint, UserCheck } from 'lucide-react';

const Attendance = () => {
    const { members, attendance, markAttendance } = useGym();
    const [searchTerm, setSearchTerm] = useState('');
    const [markingId, setMarkingId] = useState(null);

    const handleMarkPresent = async (memberId) => {
        setMarkingId(memberId);
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 500));
        markAttendance(memberId, 'manual');
        setMarkingId(null);
    };

    const today = new Date().toISOString().split('T')[0];

    const isPresentToday = (memberId) => {
        return attendance.some(a => a.memberId === memberId && a.timestamp.startsWith(today));
    };

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Attendance</h2>
                    <p className="text-gray-400">Manage daily attendance</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-400">Date</p>
                    <p className="text-xl font-bold text-gold">{new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <Card>
                <div className="mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <Input
                            placeholder="Search member to mark attendance..."
                            className="pl-10 mb-0"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <Table headers={['Member', 'Time In', 'Method', 'Action']}>
                    {filteredMembers.map(member => {
                        const todayRecord = attendance.find(a => a.memberId === member.id && a.timestamp.startsWith(today));
                        const isPresent = !!todayRecord;

                        return (
                            <TableRow key={member.id}>
                                <TableCell>
                                    <div className="font-medium text-white">{member.name}</div>
                                    <div className="text-xs text-gray-500">{member.phone}</div>
                                </TableCell>
                                <TableCell>
                                    {isPresent ? new Date(todayRecord.timestamp).toLocaleTimeString() : '-'}
                                </TableCell>
                                <TableCell>
                                    {isPresent ? (
                                        <span className={`inline-flex items-center space-x-1 text-xs px-2 py-1 rounded ${todayRecord.type === 'biometric' ? 'text-cyan-400 bg-cyan-400/10' : 'text-gray-400 bg-gray-800'
                                            }`}>
                                            {todayRecord.type === 'biometric' ? <Fingerprint size={12} /> : <UserCheck size={12} />}
                                            <span>{todayRecord.type}</span>
                                        </span>
                                    ) : '-'}
                                </TableCell>
                                <TableCell>
                                    {isPresent ? (
                                        <span className="text-green-500 flex items-center text-sm font-medium">
                                            <ClipboardCheck size={16} className="mr-1" /> Present
                                        </span>
                                    ) : (
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            className="h-8 text-xs"
                                            onClick={() => handleMarkPresent(member.id)}
                                            isLoading={markingId === member.id}
                                        >
                                            Mark Present
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </Table>
            </Card>
        </div>
    );
};

export default Attendance;
