import React from 'react'
import "../auth.form.scss"
import { Link, useNavigate } from 'react-router';

const Login = () => {
    const navigate=useNavigate()
    function submitHandler(e){
        e.preventDefault();
        navigate('/dashboard');
    }
  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form action="" onSubmit={(e)=>{
                submitHandler(e);
            }}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type='email' id='email' name='email' placeholder='Enter your email/username'/>
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type='password' id='password' name='password' placeholder='Enter your password'/>
                </div>

                <button className='button primary-button'>Login</button>
            </form>
            <p>New User? <Link to='/register'>click here</Link></p>
        </div>
    </main>
  )
}

export default Login