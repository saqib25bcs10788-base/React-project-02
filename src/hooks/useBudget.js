import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const useBudget = () => {
  const context = useContext(FinanceContext);
  
  if (!context) {
    throw new Error('useBudget must be used within a FinanceProvider');
  }

  const { transactions, budget, updateBudget } = context;

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const remainingBudget = budget.monthlyBudget - totalExpense;
  const percentageUsed = budget.monthlyBudget > 0 
    ? ((totalExpense / budget.monthlyBudget) * 100).toFixed(1) 
    : 0;

  return {
    monthlyBudget: budget.monthlyBudget,
    updateBudget,
    totalExpense,
    remainingBudget,
    percentageUsed,
  };
};
