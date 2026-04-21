import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget'; // Importing our custom hook!
import BudgetCard from '../components/BudgetCard'; // <--- HERE IS THE IMPORT!
import { toast } from 'react-toastify';

const Budget = () => {
  // We use our new custom hook here instead of writing out the math!
  const { monthlyBudget, updateBudget, totalExpense, remainingBudget, percentageUsed } = useBudget();
  const [newBudget, setNewBudget] = useState(monthlyBudget);

  const handleUpdateBudget = (e) => {
    e.preventDefault();
    if (newBudget <= 0) {
      toast.error('Budget must be a positive number!');
      return;
    }
    updateBudget(Number(newBudget));
    toast.success('Monthly budget updated!');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Budget Management</h2>

      {/* Set Budget Form */}
      <div style={{ background: '#f4f4f4', padding: '1.5rem', borderRadius: '8px' }}>
        <h3>Set Monthly Budget</h3>
        <form onSubmit={handleUpdateBudget} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <input
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(e.target.value)}
            style={{ padding: '0.5rem', flex: 1, borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '0.5rem 1rem', background: '#007BFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Update Budget
          </button>
        </form>
      </div>

      {/* Here is where we USE the imported component! */}
      <BudgetCard 
        monthlyBudget={monthlyBudget}
        totalExpense={totalExpense}
        remainingBudget={remainingBudget}
        percentageUsed={percentageUsed}
      />
    </div>
  );
};

export default Budget;