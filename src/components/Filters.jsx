import React from 'react';

const Filters = ({ filterType, setFilterType }) => {
  return (
    <select 
      value={filterType} 
      onChange={(e) => setFilterType(e.target.value)}
      style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
    >
      <option value="all">All Types</option>
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>
  );
};

export default Filters;