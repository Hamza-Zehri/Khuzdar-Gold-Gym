import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table, { TableRow, TableCell } from '../components/ui/Table';
import { Plus, Trash2, TrendingUp } from 'lucide-react';

const Expenses = () => {
    const { expenses, addExpense, removeExpense } = useGym();
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const handleAddExpense = (e) => {
        e.preventDefault();
        if (!description || !amount) return;

        addExpense({
            description,
            amount: parseFloat(amount)
        });

        setDescription('');
        setAmount('');
    };

    const totalExpenses = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Expenses</h2>
                    <p className="text-gray-400">Track gym maintenance and bills</p>
                </div>
                <div className="bg-red-900/30 border border-red-900 px-4 py-2 rounded-lg flex items-center space-x-2">
                    <TrendingUp size={20} className="text-red-500" />
                    <span className="text-gray-300">Total:</span>
                    <span className="text-xl font-bold text-white">{totalExpenses.toLocaleString()} PKR</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Add Expense Form */}
                <div className="lg:col-span-1">
                    <Card title="Add Expense">
                        <form onSubmit={handleAddExpense} className="space-y-4">
                            <Input
                                label="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="e.g. Electricity Bill"
                                required
                            />

                            <Input
                                label="Amount (PKR)"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="e.g. 5000"
                                required
                            />

                            <Button type="submit" className="w-full" variant="danger">
                                <Plus size={18} className="mr-2" />
                                Add Expense
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* Expense Sheet */}
                <div className="lg:col-span-2">
                    <Card>
                        <Table headers={['Serial #', 'Description', 'Date', 'Amount', 'Actions']}>
                            {expenses.length === 0 ? (
                                <TableRow>
                                    <TableCell className="text-center text-gray-500" colSpan={4}>No expenses recorded</TableCell>
                                </TableRow>
                            ) : (
                                expenses.slice().reverse().map((expense, index) => (
                                    <TableRow key={expense.id}>
                                        <TableCell>{expenses.length - index}</TableCell>
                                        <TableCell>{expense.description}</TableCell>
                                        <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                                        <TableCell className="font-mono text-red-400">-{expense.amount.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2"
                                                onClick={() => removeExpense(expense.id)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </Table>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Expenses;
