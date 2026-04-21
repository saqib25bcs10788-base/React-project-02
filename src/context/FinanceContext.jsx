import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  // Initialize state from local storage or set defaults
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('budget');
    return saved ? JSON.parse(saved) : { monthlyBudget: 50000 };
  });

  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  // CRUD Operations
  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: uuidv4(),
      ...transactionData,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(
      transactions.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const updateBudget = (amount) => {
    setBudget({ monthlyBudget: amount });
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budget,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        updateBudget,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};