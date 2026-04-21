import React from 'react';
import { formatCurrency } from '../utils/currencyFormatter';

const TransactionCard = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === 'income';
  
  // Check if it's a foreign currency transaction
  const isForeign = transaction.originalCurrency && transaction.originalCurrency !== 'INR';
  
  return (
    <div style={{
      border: '1px solid #ddd', padding: '1rem', borderRadius: '8px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderLeft: `5px solid ${isIncome ? 'green' : 'red'}`, background: '#fff'
    }}>
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>{transaction.title}</h3>
        <span style={{ fontSize: '0.9rem', color: '#555' }}>
          {transaction.category} | {new Date(transaction.date).toLocaleDateString()}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          
          {/* Main Converted INR Amount */}
          <strong style={{ color: isIncome ? 'green' : 'red', fontSize: '1.2rem' }}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </strong>

          {/* Mini Foreign Currency Label */}
          {isForeign && (
            <span style={{ fontSize: '0.8rem', color: '#888' }}>
              ({transaction.originalAmount} {transaction.originalCurrency})
            </span>
          )}

        </div>
        <button 
          onClick={() => onDelete(transaction.id)}
          style={{ background: '#ff4d4f', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;