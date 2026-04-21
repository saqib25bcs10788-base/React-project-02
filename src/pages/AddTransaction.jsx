import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTransactions } from '../hooks/useTransactions';
import { useNavigate } from 'react-router-dom';
import { fetchExchangeRates } from '../services/api';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

// Form Validation Rules
const schema = yup.object().shape({
  title: yup.string().required('Title is required!'),
  amount: yup.number().typeError('Must be a number').positive('Must be positive').required('Amount is required!'),
  type: yup.string().required('Type is required!'),
  category: yup.string().required('Category is required!'),
  date: yup.string().required('Date is required!'),
  currency: yup.string().required('Currency is required!')
});

const AddTransaction = () => {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();
  const [rates, setRates] = useState(null);

  // Fetch live exchange rates when the form loads
  useEffect(() => {
    const getRates = async () => {
      const data = await fetchExchangeRates();
      if (data) setRates(data);
    };
    getRates();
  }, []);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      currency: 'INR',
      date: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = (data) => {
    let finalAmountINR = data.amount;

    // Convert foreign currency to INR using the live API rates
    if (data.currency !== 'INR' && rates) {
      const rate = rates[data.currency];
      finalAmountINR = data.amount / rate;
    } else if (data.currency !== 'INR' && !rates) {
      toast.error("Could not fetch exchange rates. Try again!");
      return;
    }

    const newTransaction = {
      id: uuidv4(),
      title: data.title,
      amount: Math.round(finalAmountINR), // Store the converted INR for Dashboard math
      type: data.type,
      category: data.category,
      date: data.date,
      originalAmount: data.amount,       // Keep the original foreign amount
      originalCurrency: data.currency    // Keep the original currency code
    };

    addTransaction(newTransaction);
    toast.success('Transaction Added Successfully!');
    navigate('/transactions');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', background: '#fff', padding: '2rem', borderRadius: '8px' }}>
      <h2>Add New Transaction</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Title */}
        <div>
          <input {...register('title')} placeholder="Transaction Title (e.g., Netflix)" style={{ width: '100%' }} />
          <p style={{ color: 'red', margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>{errors.title?.message}</p>
        </div>

        {/* Currency & Amount Row */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <select {...register('currency')} style={{ width: '100%' }}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
          <div style={{ flex: 2 }}>
            <input type="number" step="0.01" {...register('amount')} placeholder="Amount" style={{ width: '100%' }} />
            <p style={{ color: 'red', margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>{errors.amount?.message}</p>
          </div>
        </div>

        {/* Type & Category Row */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select {...register('type')} style={{ flex: 1 }}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          
          <div style={{ flex: 2 }}>
            <input {...register('category')} placeholder="Category (e.g., Entertainment)" style={{ width: '100%' }} />
            <p style={{ color: 'red', margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>{errors.category?.message}</p>
          </div>
        </div>

        {/* Date */}
        <div>
          <input type="date" {...register('date')} style={{ width: '100%' }} />
          <p style={{ color: 'red', margin: '0.2rem 0 0 0', fontSize: '0.8rem' }}>{errors.date?.message}</p>
        </div>

        <button type="submit">Save Transaction</button>
        {rates === null && <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'center' }}>Connecting to live currency API...</p>}
      </form>
    </div>
  );
};

export default AddTransaction;