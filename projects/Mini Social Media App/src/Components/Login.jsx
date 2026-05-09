import React, { useState } from "react";

const Login = (props) => {
  const [usernName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    props.setUser(usernName)
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          placeholder="Username"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
