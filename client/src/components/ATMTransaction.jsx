import React, { useState } from 'react';
import axios from 'axios';

const ATMTransaction = () => {
  const [user, setUser] = useState({
    firstName: '',
    mobile: '',
    amt: '',
    transactionType: 'Withdraw'
  });

  const handleChange = (e) => setUser({ ...user, [e.target.id]: e.target.value });

  const handleTransaction = async () => {
    try {
      const res = await axios.patch('http://localhost:8080/api/atm', user);
      console.log(res.data.message || res.data);
     // alert(res.status === 200 ? "Transaction Sucessful" : "Transaction Failed")
    } catch (err) {
      console.error(err);
      alert('Transaction failed');
    }
  };

  return (
    <div>
      <h2>ATM Transaction</h2>
      <div style={{ padding : '10px', display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}} >
        <p>First Name</p>
        <input type="text" name="firstName" id="firstName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Last Name</p>
        <input type="text" name="lastName" id="lastName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Mobile Number</p>
        <input type="text" inputMode='numeric' name="mobile" id="mobile" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Transaction Type</p>  
        <select name="transactionType" id="transactionType" onChange={handleChange}>
          <option value="Withdraw">Withdraw</option>
          <option value="Deposit">Deposit</option>
        </select>
      </div>

      <div>

      <h3>Transfer Amount</h3>
        <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
          <p>Amount</p>
          <input type="text" inputMode='numeric' name="amt" id="amt" onChange={handleChange} />
        </div>
      </div>

      <button onClick={handleTransaction}>Submit</button>
    </div>
  );
};

export default ATMTransaction;
