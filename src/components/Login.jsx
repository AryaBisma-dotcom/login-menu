import React, { useState } from 'react';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const Login = ({setIsAuthenticated}) => {
  const [navigate, setNavigate] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState (false)
  const [showPassword, setShowPassword] = useState (false)

  const generateAccessToken = () => {
    return uuidv4();
  };

  const togglePasswordVisibility = () =>{
    setShowPassword(!showPassword)
  }

  useEffect(() =>{
    const storedUsername = localStorage.getItem('username')
    const storedPassword = localStorage.getItem('password')

    if(storedUsername && storedPassword){
      setUsername(storedUsername)
      setPassword(storedPassword)
      setRememberMe(true)
  }
  const token = localStorage.getItem('access_token');
  if (token) {
    setIsAuthenticated(true);
    setNavigate(true);
  }
}, [setIsAuthenticated]);

const rememberMeHandler = (event) => {
  setRememberMe(event.target.checked)  
}

  const submit = async (event) => {
    event.preventDefault();
    if (username === 'admin' && password === 'P@ssw0rd') {
      const apiUrl = 'http://202.157.189.96/pis-intranet-idp-sts/connect/token';
      const bodyRequest = {
        grant_type: 'password',
        username: username,
        password: password,
        client_id: 'FEClass',
        client_secret: 'Expelliarmus'
      };

      const storeAccessToken = (token) => {
        localStorage.setItem('access_token', token);
        const expirationTime = new Date().getTime() + 3600000 ;
        localStorage.setItem('token_expiration', expirationTime);
      };
    
      const checkTokenExpiration = () => {
        const expirationTime = localStorage.getItem('token_expiration');
        if (expirationTime && new Date().getTime() > parseInt(expirationTime)) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('token_expiration');
          setIsAuthenticated(false);
          alert("Token has expired, please login again")
        }
      };

      try {
        const response = await axios.post(apiUrl, bodyRequest, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        });

        const accessToken = generateAccessToken()

        console.log('Received', response);
        storeAccessToken(accessToken);
        setIsAuthenticated(true)
        if(rememberMe) {
          localStorage.setItem('username', username)
          localStorage.setItem('password', password)
        } else {
          localStorage.removeItem('password')
        }
        localStorage.setItem('username', username)
        setNavigate(true);
        alert('Login Success')
        setInterval(checkTokenExpiration, 60000);
      } catch (error) {
        console.error('Error man', error);
        alert("Login Failed")
      }
    } else {
      alert('Invalid username or password');
    }
  };

  if (navigate) {
    return <Navigate to="/home" />;
  }

  return (
    <main className="form-signin">
      <form onSubmit={submit}>
        <h1 className="h3 mb-3 fw-normal">Testing</h1>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="floatingInput"
            placeholder="Username"
            autoComplete='off'
            required={true}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label htmlFor="floatingInput">Username</label>
        </div>
        <div className="form-floating">
          <input
           type={showPassword ? 'text' : 'password'}
            className="form-control"
            id="floatingPassword"
            placeholder="Password"
            autoComplete='off'
            required={true}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label htmlFor="floatingPassword">Password</label>
          <span onClick={togglePasswordVisibility} style={{ cursor: 'pointer' }}>
          {showPassword ? 'Hide' : 'Show'}
        </span>
        </div>
        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="rememberMe"
            checked={rememberMe}
            onChange={rememberMeHandler}
          />
        <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
      </div>
        <button className="btn btn-primary w-100 py-2" type="submit">
          Sign in
        </button>
        <p className="mt-5 mb-3 text-body-secondary">@LALALA SYALALA</p>
      </form>
    </main>
  );
};

export default Login;
