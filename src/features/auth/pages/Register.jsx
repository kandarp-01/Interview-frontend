import React from 'react'
import { Link, useNavigate } from 'react-router';

const Register = () => {
  const navigate=useNavigate()
  function submitHandler(e){
    e.preventDefault();
    navigate('/login');
  }

  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form action="" onSubmit={(e)=>{
                submitHandler(e);
            }}>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input type='text' id='username' name='username' placeholder='Enter your Username'/>
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type='email' id='email' name='email' placeholder='Enter your Email'/>
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type='password' id='password' name='password' placeholder='Enter your Password'/>
                </div>

                <button className='button primary-button'>Register</button>
            </form>
            <p>Already have an account? <Link to='/login'>click here</Link></p>
        </div>

        
    </main>
  )
}

export default Register