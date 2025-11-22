import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGym } from '../context/GymContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { ArrowLeft, Save, Fingerprint, CheckCircle } from 'lucide-react';

const AddMember = () => {
    const navigate = useNavigate();
    const { addMember } = useGym();
    const [isLoading, setIsLoading] = useState(false);
    const [isEnrolling, setIsEnrolling] = useState(false);
    const [biometricId, setBiometricId] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        fatherName: '',
        phone: '',
        address: '',
        bloodGroup: '',
        cnic: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleStartEnrollment = () => {
        setIsEnrolling(true);
        setBiometricId('');
        // In a real app, this would trigger the USB device listener
    };

    const handleSimulateScan = () => {
        // Simulate capturing a unique ID from the device
        const simulatedId = 'BIO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        setBiometricId(simulatedId);
        setIsEnrolling(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        await new Promise(resolve => setTimeout(resolve, 500));

        addMember({
            ...formData,
            biometricId: biometricId || null
        });

        setIsLoading(false);
        navigate('/members');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={() => navigate(-1)}>
                    <ArrowLeft size={20} />
                </Button>
                <h2 className="text-2xl font-bold text-white">Add New Member</h2>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Full Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Ali Khan"
                        />
                        <Input
                            label="Father's Name"
                            name="fatherName"
                            value={formData.fatherName}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Ahmed Khan"
                        />
                        <Input
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="0300-1234567"
                        />
                        <Input
                            label="CNIC (Optional)"
                            name="cnic"
                            value={formData.cnic}
                            onChange={handleChange}
                            placeholder="00000-0000000-0"
                        />
                        <Input
                            label="Address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            className="md:col-span-2"
                            placeholder="Street address, Area"
                        />
                        <Input
                            label="Blood Group (Optional)"
                            name="bloodGroup"
                            value={formData.bloodGroup}
                            onChange={handleChange}
                            placeholder="e.g. A+"
                        />
                    </div>

                    {/* Biometric Enrollment Section */}
                    <div className="border-t border-white/10 pt-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                            <Fingerprint className="mr-2 text-[#FFD700]" />
                            Biometric Enrollment
                        </h3>

                        <div className="bg-white/5 rounded-xl p-6 text-center">
                            {biometricId ? (
                                <div className="flex flex-col items-center text-green-500">
                                    <CheckCircle size={48} className="mb-2" />
                                    <p className="font-medium">Fingerprint Enrolled Successfully</p>
                                    <p className="text-xs text-gray-500 mt-1">ID: {biometricId}</p>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="mt-4 text-gray-400 hover:text-white"
                                        onClick={() => setBiometricId('')}
                                    >
                                        Re-enroll
                                    </Button>
                                </div>
                            ) : isEnrolling ? (
                                <div className="space-y-4 animate-pulse">
                                    <Fingerprint size={48} className="mx-auto text-[#FFD700]" />
                                    <p className="text-gray-300">Place finger on scanner...</p>
                                    <div className="flex justify-center space-x-4">
                                        <Button type="button" onClick={handleSimulateScan}>
                                            Simulate Scan
                                        </Button>
                                        <Button type="button" variant="ghost" onClick={() => setIsEnrolling(false)}>
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <p className="text-gray-400 mb-4">Enroll member's fingerprint for kiosk attendance.</p>
                                    <Button type="button" variant="secondary" onClick={handleStartEnrollment}>
                                        Start Enrollment
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-white/10">
                        <Button type="submit" isLoading={isLoading} className="w-full md:w-auto">
                            <Save size={18} className="mr-2" />
                            Save Member
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default AddMember;
