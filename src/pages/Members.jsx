import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table, { TableRow, TableCell } from '../components/ui/Table';

import { UserPlus, Search, User, Trash2 } from 'lucide-react';

const Members = () => {
    const { members, removeMember } = useGym();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.phone.includes(searchTerm) ||
        (member.cnic && member.cnic.includes(searchTerm))
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white">Members</h2>
                    <p className="text-gray-400">Manage gym members</p>
                </div>
                <Link to="/members/add">
                    <Button>
                        <UserPlus size={18} className="mr-2" />
                        Add Member
                    </Button>
                </Link>
            </div>

            <Card>
                <div className="mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                        <Input
                            placeholder="Search by name, phone, or CNIC..."
                            className="pl-10 mb-0"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {filteredMembers.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <User size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No members found.</p>
                    </div>
                ) : (
                    <Table headers={['Name', 'Father Name', 'Phone', 'Join Date', 'Status', 'Actions']}>
                        {filteredMembers.map((member) => (
                            <TableRow key={member.id}>
                                <TableCell>
                                    <div className="font-medium text-white">{member.name}</div>
                                    <div className="text-xs text-gray-500">{member.cnic}</div>
                                </TableCell>
                                <TableCell>{member.fatherName}</TableCell>
                                <TableCell>{member.phone}</TableCell>
                                <TableCell>{new Date(member.joinDate).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-200">
                                        Active
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="ghost"
                                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2"
                                        onClick={() => removeMember(member.id)}
                                    >
                                        <Trash2 size={18} />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </Table>
                )}
            </Card>
        </div>
    );
};

export default Members;
