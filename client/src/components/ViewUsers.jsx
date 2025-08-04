import { useEffect, useState } from 'react';
import axios from 'axios';

const ViewUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect( () => {
    axios
    .get('http://localhost:8080/api/users')
    .then((res) => setUsers(res.data))
    .catch(console.error);
  }, []);

  console.log(users)

  return (
  users.length > 0 ?
    <div>
        <div style={{ padding : '10px', display : "flex", flexDirection : 'start', alignContent : "center", gap : '10px' }}>
            <div style={{alignItems : 'center', alignContent : 'center'}} >
              <img style ={{height : '35px'}} src="https://upload.wikimedia.org/wikipedia/commons/5/59/ZS_Associates.svg" alt="" />
            </div>
            <h2>ZSers</h2>
        </div>
        <div>
            {users.map((user) => (
          <div
            key={user.uniqueID}
            style={{
              border: '1px solid gray',
              marginBottom: '10px',
              padding: '10px',
              borderRadius: '8px',
              backgroundColor: '#f5f5f5',
            }}
          >
            <h3 style={{ margin: 0 }}>
              {user.firstName} {user.lastName}
            </h3>
            <p>Mobile: {user.mobile}</p>
            <p>Balance: ₹{user.accountBalance}</p>
          </div>
        ))}
        </div>
        
    </div>
  :
  null
  )

};

export default ViewUsers;
