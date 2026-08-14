import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";


const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const {loading,handleRegister} = useAuth()
  const navigate = useNavigate();
  async function submitHandler(e) {
    e.preventDefault();
    await handleRegister({username,email,password});
    navigate('/login');
  }

  if(loading){
    return <main><h1>Loading...</h1></main>
  }

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              onChange={(e)=>{
                setUsername(e.target.value);
              }}
              value={username}
              id="username"
              name="username"
              placeholder="Enter your Username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              onChange={(e)=>{
                setEmail(e.target.value);
              }}
              value={email}
              id="email"
              name="email"
              placeholder="Enter your Email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              onChange={(e)=>{
                setPassword(e.target.value);
              }}
              value={password}
              id="password"
              name="password"
              placeholder="Enter your Password"
            />
          </div>

          <button className="button primary-button">Register</button>
        </form>
        <p>
          Already have an account? <Link to="/login">click here</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
