import React, { useEffect, useState } from "react";
import "./Users.css";

const Users = () => {
  const [myusers, setMyusers] = useState([]);
  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/randomusers")
      .then((res) => res.json())
      .then((data) => setMyusers(data.data.data));
  }, []);

  console.log(myusers);
  return (
    <div className="users-container">
      {myusers.map((item, index) => (
        <div className="user-card" key={index}>
          <img 
            className="user-image" 
            src={item.picture.large || item.picture.medium} 
            alt={`${item.name.first} ${item.name.last}`} 
          />
          <div className="user-details">
            <h2 className="user-name">{`${item.name.title} ${item.name.first} ${item.name.last}`}</h2>
            <p className="user-email">{item.email}</p>
            <p className="user-info">
              <strong>Age:</strong> {item.dob.age} | <strong>Gender:</strong> {item.gender}
            </p>
            <p className="user-phone">
              <strong>Phone:</strong> {item.phone}
            </p>
            <p className="user-location">
              {`${item.location.street.number} ${item.location.street.name}, ${item.location.city}, ${item.location.state}, ${item.location.country} ${item.location.postcode}`}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Users;
