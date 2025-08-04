import { useState } from 'react';
import axios from 'axios';

const CreateUser = () => {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    aadhaarCard: '',
    accountBalance: ''
  });

  const handleChange = (e) => setUser({ ...user, [e.target.id]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:8080/api/newUser', user);
      console.log(res.data);
      //alert(res.status == 200 ? "Transaction Sucessful" : "Transaction Failed")

    } catch (err) {
      console.error(err);
      console.log(err);
    }
  };

  
  console.log(user)

  return (
    <div>
      <h2>Add new ZSer</h2>
      <div>
        <p>First Name</p>
        <input type="text" name="firstName" id="firstName" onChange={handleChange} />
      </div>
      <div>
        <p>Last Name</p>
        <input type="text" name="lastName" id="lastName" onChange={handleChange} />
      </div>
      <div>
        <p>Mobile Number</p>
        <input type="text" name="mobile" id="mobile" onChange={handleChange} />
      </div>
      <div>
        <p>Aadhar Card Number</p>
        <input type="text" name="aadhaarCard" id="aadhaarCard" onChange={handleChange} />
      </div>
      <div>
        <p>Initial Deposit</p>
        <input type="text" name="accountBalance" id="accountBalance" onChange={handleChange} />
      </div>
      
      <button onClick={handleSubmit}>Create</button>
    </div>
  );
};

export default CreateUser;
