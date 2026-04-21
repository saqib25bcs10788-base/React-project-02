import React, { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

const Transactions = () => {
  const { transactions, deleteTransaction } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Use the debounce hook! It waits 500ms after the user stops typing to update.
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Filter logic using the debounced value instead of the raw typed value
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      <h2>Transactions List</h2>

      {/* Render our new Search and Filter components */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filters filterType={filterType} setFilterType={setFilterType} />
      </div>

      {/* Render our Transaction Cards */}
      {filteredTransactions.length === 0 ? (
        <p>No transactions found. Go add some!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredTransactions.map((t) => (
            <TransactionCard 
              key={t.id} 
              transaction={t} 
              onDelete={deleteTransaction} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Transactions;