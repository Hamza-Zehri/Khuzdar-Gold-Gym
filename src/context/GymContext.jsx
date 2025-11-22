import React, { createContext, useContext, useState, useEffect } from 'react';

const GymContext = createContext();

export const useGym = () => useContext(GymContext);

export const GymProvider = ({ children }) => {
  // Initialize state from localStorage or defaults
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('gym_members');
    return saved ? JSON.parse(saved) : [];
  });

  const [fees, setFees] = useState(() => {
    const saved = localStorage.getItem('gym_fees');
    return saved ? JSON.parse(saved) : [];
  });

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('gym_attendance');
    return saved ? JSON.parse(saved) : [];
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('gym_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gym_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Default admin credentials if not set
  useEffect(() => {
    const storedCreds = localStorage.getItem('gym_admin_creds');
    if (!storedCreds) {
      localStorage.setItem('gym_admin_creds', JSON.stringify({ username: 'admin', password: '123' }));
    }
  }, []);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('gym_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('gym_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem('gym_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('gym_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('gym_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('gym_user');
    }
  }, [user]);

  // Actions
  const addMember = (member) => {
    const newMember = { ...member, id: Date.now().toString(), joinDate: new Date().toISOString() };
    setMembers([...members, newMember]);
    return newMember;
  };

  const removeMember = (id) => {
    if (window.confirm('Are you sure you want to delete this member? This action cannot be undone.')) {
      setMembers(members.filter(m => m.id !== id));
      // Optional: Remove associated fees and attendance if needed
      setFees(fees.filter(f => f.memberId !== id));
      setAttendance(attendance.filter(a => a.memberId !== id));
    }
  };

  const addFee = (fee) => {
    const newFee = { ...fee, id: Date.now().toString(), date: new Date().toISOString() };
    setFees([...fees, newFee]);
  };

  const removeFee = (id) => {
    if (window.confirm('Are you sure you want to delete this fee record?')) {
      setFees(fees.filter(f => f.id !== id));
    }
  };

  const addExpense = (expense) => {
    const newExpense = { ...expense, id: Date.now().toString(), date: new Date().toISOString() };
    setExpenses([...expenses, newExpense]);
  };

  const removeExpense = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setExpenses(expenses.filter(e => e.id !== id));
    }
  };

  const markAttendance = (memberId, type = 'manual') => {
    const newRecord = {
      id: Date.now().toString(),
      memberId,
      timestamp: new Date().toISOString(),
      type // 'manual' or 'biometric'
    };
    setAttendance([...attendance, newRecord]);
    return newRecord;
  };

  const getMemberAttendance = (memberId) => {
    return attendance.filter(a => a.memberId === memberId);
  };

  const getMemberFees = (memberId) => {
    return fees.filter(f => f.memberId === memberId);
  };

  // Auth Actions
  const login = (username, password) => {
    const storedCreds = JSON.parse(localStorage.getItem('gym_admin_creds'));
    if (username === storedCreds.username && password === storedCreds.password) {
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const changePassword = (newPassword) => {
    const storedCreds = JSON.parse(localStorage.getItem('gym_admin_creds'));
    const newCreds = { ...storedCreds, password: newPassword };
    localStorage.setItem('gym_admin_creds', JSON.stringify(newCreds));
    return true;
  };

  return (
    <GymContext.Provider value={{
      members,
      fees,
      attendance,
      expenses,
      addMember,
      removeMember,
      addFee,
      removeFee,
      addExpense,
      removeExpense,
      markAttendance,
      getMemberAttendance,
      getMemberFees,
      user,
      login,
      logout,
      changePassword
    }}>
      {children}
    </GymContext.Provider>
  );
};
