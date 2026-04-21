import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // The default calendar styles
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';

const CalendarView = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Helper function to format dates so they match our transaction data (YYYY-MM-DD)
  const formatDate = (date) => {
    // Adjust for local timezone offset
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().split('T')[0];
  };

  // Find transactions for the currently clicked date
  const dayTransactions = transactions.filter(
    (t) => t.date === formatDate(selectedDate)
  );

  // This function adds visual "dots" to days on the calendar that have transactions
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const formattedCalendarDate = formatDate(date);
      const hasIncome = transactions.some(t => t.date === formattedCalendarDate && t.type === 'income');
      const hasExpense = transactions.some(t => t.date === formattedCalendarDate && t.type === 'expense');

      return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '4px' }}>
          {hasIncome && <div style={{ width: '6px', height: '6px', background: 'green', borderRadius: '50%' }} />}
          {hasExpense && <div style={{ width: '6px', height: '6px', background: 'red', borderRadius: '50%' }} />}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
      
      {/* Left Side: The Calendar */}
      <div style={{ flex: 1, minWidth: '300px', background: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <h2>Calendar</h2>
        <Calendar 
          onChange={setSelectedDate} 
          value={selectedDate} 
          tileContent={tileContent}
          style={{ width: '100%', border: 'none' }}
        />
      </div>

      {/* Right Side: Transactions for the Selected Day */}
      <div style={{ flex: 1, minWidth: '300px' }}>
        <h2>Transactions on {selectedDate.toLocaleDateString()}</h2>
        
        {dayTransactions.length === 0 ? (
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', textAlign: 'center', color: '#888' }}>
            <p>No transactions on this day.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {dayTransactions.map((t) => (
              <TransactionCard 
                key={t.id} 
                transaction={t} 
                onDelete={deleteTransaction} 
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default CalendarView;