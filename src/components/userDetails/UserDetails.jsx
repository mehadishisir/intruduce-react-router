import React from "react";
import { useLoaderData, useParams } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  console.log(user);
  const { website, name } = user;

  return (
    <div>
      <h1>this is user details</h1>
      <h2>name:{name}</h2>
      <p>{website}</p>
    </div>
  );
};

export default UserDetails;
