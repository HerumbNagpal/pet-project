import { useState } from 'react';
import axios from 'axios';

const TransferMoney = () => {
  const [data, setData] = useState({
    senderFirstName: '',
    senderLastName : '',
    senderMobile: '',
    receiverFirstName: '',
    receiverLastName : '',
    receiverMobile: '',
    amt: ''
  });

  const handleChange = (e) => setData({ ...data, [e.target.id]: e.target.value });

  const handleTransfer = async () => {
    try {
      console.log(data)
          const res = await axios.patch('http://localhost:8080/api/moneytransfer', data);
          console.log(res.data);
          //alert(res.status === 200 ? "Transaction Sucessful" : "Transaction Failed")
    } catch (err) {
      console.error(err);
      //alert('Error during transfer');
    }
  };

  return (
    <div>
      <h2>Bank Transfer</h2>
      <h3>Sender's Information</h3>
      <div style={{ padding : '10px', display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}} >
        <p>First Name</p>
        <input type="text" name="senderFirstName" id="senderFirstName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Last Name</p>
        <input type="text" name="senderLastName" id="senderLastName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Mobile Number</p>
        <input type="text" inputMode='numeric' name="senderMobile" id="senderMobile" onChange={handleChange} />
      </div>
      <h3>Reciever's Information</h3>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>First Name</p>
        <input type="text" name="receiverFirstName" id="receiverFirstName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Last Name</p>
        <input type="text" name="receiverLastName" id="receiverLastName" onChange={handleChange} />
      </div>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Mobile Number</p>
        <input type="text" inputMode='numeric' name="receiverMobile" id="receiverMobile" onChange={handleChange} />
      </div>

      <h3>Transfer Amount</h3>
      <div style={{ padding : '10px',display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}}>
        <p>Amount</p>
        <input type="text" inputMode='numeric' name="amt" id="amt" onChange={handleChange} />
      </div>


      <button onClick={handleTransfer} >Transfer</button>
    </div>
  );
};

export default TransferMoney;
