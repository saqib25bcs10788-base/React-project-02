import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import Charts from '../components/Charts'; // <--- HERE IS THE IMPORT!
import { formatCurrency } from '../utils/currencyFormatter';

const Dashboard = () => {
  const { transactions } = useTransactions();

  // Bulletproof Income Calculation
  const totalIncome = transactions
    .filter(t => t.type?.toLowerCase() === 'income')
    .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  // Bulletproof Expense Calculation
  const totalExpense = transactions
    .filter(t => t.type?.toLowerCase() === 'expense')
    .reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  // Calculate Net Balance
  const balance = totalIncome - totalExpense;

  return (
    <div>
      <h2>Financial Dashboard</h2>

      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1.5rem', background: '#e6f7ff', borderRadius: '8px', flex: 1 }}>
          <h3>Total Income</h3>
          <h2 style={{ color: 'green' }}>+{formatCurrency(totalIncome)}</h2>
        </div>
        <div style={{ padding: '1.5rem', background: '#fff1f0', borderRadius: '8px', flex: 1 }}>
          <h3>Total Expenses</h3>
          <h2 style={{ color: 'red' }}>-{formatCurrency(totalExpense)}</h2>
        </div>
        <div style={{ padding: '1.5rem', background: '#f6ffed', borderRadius: '8px', flex: 1 }}>
          <h3>Net Balance</h3>
          <h2 style={{ color: balance >= 0 ? 'green' : 'red' }}>{formatCurrency(balance)}</h2>
        </div>
      </div>

      {/* Here is where we USE the imported component! */}
      <Charts transactions={transactions} />
    </div>
  );
};

export default Dashboard;