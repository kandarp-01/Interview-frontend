import React, { useState } from "react";
import "../auth.form.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";


const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const {loading, handleLogin} = useAuth();
  async function submitHandler(e) {
    e.preventDefault();
    await handleLogin({username,password});
    navigate('/');
  }
  if(loading){
    return (<main><h1>Loading...</h1></main>)
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              onChange={(e)=>{
                setUsername(e.target.value);
              }}
              value={username}
              type="text"
              id="username"
              name="username"
              placeholder="Enter your email/username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              onChange={(e)=>{
                setPassword(e.target.value);
              }}
              value={password}
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>

          <button className="button primary-button">Login</button>
        </form>
        <p>
          New User? <Link to="/register">click here</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
