import React from 'react';
import { formatCurrency } from '../utils/currencyFormatter';

const BudgetCard = ({ monthlyBudget, totalExpense, remainingBudget, percentageUsed }) => {
  const isOverBudget = percentageUsed > 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #eee' }}>
        <span style={{ fontSize: '1.2rem' }}>Monthly Budget Limit:</span>
        <strong style={{ fontSize: '1.2rem' }}>{formatCurrency(monthlyBudget)}</strong>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #eee' }}>
        <span style={{ fontSize: '1.2rem' }}>Total Spent:</span>
        <strong style={{ fontSize: '1.2rem', color: 'red' }}>{formatCurrency(totalExpense)}</strong>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: remainingBudget < 0 ? '#fff1f0' : '#f6ffed', borderRadius: '8px' }}>
        <span style={{ fontSize: '1.2rem' }}>Remaining Budget:</span>
        <strong style={{ fontSize: '1.2rem', color: remainingBudget < 0 ? 'red' : 'green' }}>
          {formatCurrency(remainingBudget)}
        </strong>
      </div>

      {/* Visual Progress Bar */}
      <div style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Budget Used</span>
          <span style={{ color: isOverBudget ? 'red' : 'inherit', fontWeight: 'bold' }}>
            {percentageUsed}%
          </span>
        </div>
        <div style={{ width: '100%', height: '20px', background: '#ddd', borderRadius: '10px', overflow: 'hidden' }}>
          <div 
            style={{ 
              width: `${Math.min(percentageUsed, 100)}%`, 
              height: '100%', 
              background: isOverBudget ? 'red' : (percentageUsed > 80 ? 'orange' : 'green'),
              transition: 'width 0.3s ease-in-out'
            }} 
          />
        </div>
        {isOverBudget && (
          <p style={{ color: 'red', marginTop: '0.5rem', textAlign: 'center' }}>⚠️ You have exceeded your monthly budget!</p>
        )}
      </div>
    </div>
  );
};

export default BudgetCard;