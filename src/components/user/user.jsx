import React from "react";
import { Link } from "react-router";

const User = ({ user }) => {
  const { id, name, email } = user;
  const divStyle = {
    border: "2px solid aqua",
    borderRadius: "20px",
  };

  return (
    <div style={divStyle}>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <Link to={`/users/${id}`}> Show Details</Link>
    </div>
  );
};

export default User;
