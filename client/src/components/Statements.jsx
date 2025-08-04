import { useState } from 'react';
import axios from 'axios';

const Statement = () => {

  const [user,setUser] = useState({
    firstName : '',
    lastName : '',
    mobile : '',
    order:'asc'
  });

  const [transactions, setTransactions] = useState([]);

  const handleChange = (e) => setUser({...user, [e.target.id] : e.target.value })


  const handleSubmit = async() => {
    try{
        console.log(user)  
        const res = await axios.post('http://localhost:8080/api/user/transactionHistory',user)
        setTransactions(res.data.transactions)
        console.log(res.data.transactions);
    } catch (err) {
      console.error(err);
      //alert('Error during transfer');
    }
  }


  const formatIST = (dateStr) => {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(new Date(dateStr));
};


const handleSort = async() => {
  setUser(prev =>({
    ...prev,
    order : prev.order === 'asc' ? 'desc' : 'asc'
  }))

  try{
        console.log(user)  
        const res = await axios.post('http://localhost:8080/api/user/transactionHistory',user)
        setTransactions(res.data.transactions)
        console.log(res.data.transactions);
  } catch (err) {
      console.error(err);
  } 


}

  return (
    <div>
        <div style={{ margin : '10px', padding : '10px', display : "flex", flexDirection : 'start', alignContent : "center", gap : '10px' }}>
            <div style={{alignItems : 'center', alignContent : 'center'}} >
              <img style ={{height : '35px'}} src="https://upload.wikimedia.org/wikipedia/commons/5/59/ZS_Associates.svg" alt="" />
            </div>
            <h2>Statement Log</h2>
        </div>
        <div style={{ padding : '10px', display : 'flex' , alignItems :'center', gap: '20px', height : '20px'}} >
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
         <button onClick={handleSubmit}  >Download Statements</button>
        </div>

        <div>
            
                <div
                    style={{
                    fontWeight : 'bolder',
                    display : 'flex',
                    gap : '25px',
                    borderBottom: '1px solid gray',
                    margin: '40px', 
                    padding: '10px',
                    }}
                >
                    <p style={{width : '200px', cursor : 'pointer'}} onClick={handleSort} >Date </p>
                    <p style={{width : '200px'}} >Description</p>
                    <p style={{width : '200px'}} >Amount</p>
                    <p style={{width : '200px'}}>Account Balance</p>
                </div>
        </div>

        <div>
            {transactions.length === 0 ? (
                <p>No transactions to display</p>
            ) : (
                
                (transactions.map((transaction) => (
                <div
                    key={transaction._id}
                    style={{
                    display : 'flex',
                    gap : '25px',
                    borderBottom: '1px solid gray',
                    margin: '40px', 
                    padding: '10px',
                    }}
                >
                    <p style={{width : '200px'}} >{formatIST(transaction.date)} </p>
                    <p style={{width : '200px'}} >{transaction.desc}</p>
                    <p style={{width : '200px'}} >₹{transaction.amount}</p>
                    <p style={{width : '200px'}}>₹{transaction.balance}</p>
                </div>
                )))
            )}
        </div>
        
    </div>
  )

};

export default Statement;
