import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// import CalendarView from './pages/CalendarView';
import AddTransaction from './pages/AddTransaction';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budget from './pages/Budget';

function App() {
  return (
    <FinanceProvider>
      <Router>
        <div className="app-container">
          <nav style={{ padding: '1rem', background: '#333', color: 'white', display: 'flex', gap: '1rem' }}>
            <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
            <Link to="/transactions" style={{ color: 'white', textDecoration: 'none' }}>Transactions</Link>
            <Link to="/transactions/new" style={{ color: 'white', textDecoration: 'none' }}>Add Transaction</Link>
            <Link to="/budget" style={{ color: 'white', textDecoration: 'none' }}>Budget</Link>
          </nav>

          <main style={{ padding: '2rem' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/transactions/new" element={<AddTransaction />} />
              <Route path="/budget" element={<Budget />} />
            </Routes>
          </main>
          
          <ToastContainer position="bottom-right" />
        </div>
      </Router>
    </FinanceProvider>
  );
}

export default App;