import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';



import CreateUser from './CreateUser';
import ViewUsers from './ViewUsers';
import TransferMoney from './TransferMoney';
import ATMTransaction from './ATMTransaction';
import Statement from './Statements';

function HomePage() {
  return (
   <Router>
      <div style={{ padding: '20px' }}>
        <h1>ZS Bank</h1>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <Link to="/create-user">Create User</Link>
          <Link to="/view-users">View Users</Link>
          <Link to="/transfer-money">Transfer Money</Link>
          <Link to="/atm-transaction">ATM Transaction</Link>
          <Link to="/statements">Statements</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/create-user" element={<CreateUser />} />
          <Route path="/view-users" element={<ViewUsers />} />
          <Route path="/transfer-money" element={<TransferMoney />} />
          <Route path="/atm-transaction" element={<ATMTransaction />} />
          <Route path="/statements" element={<Statement />} />

          {/* Default route or welcome screen */}
          <Route path="/" element={<p>Welcome to ZS Bank. Choose an option above.</p>} />
        </Routes>
      </div>
    </Router>
  );
}

export default HomePage;
