import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleToggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleAuthSuccess = () => {
    onAuthSuccess();
  };

  return (
    <>
      {isLogin ? (
        <Login 
          onToggleForm={handleToggleForm} 
          onLoginSuccess={handleAuthSuccess}
        />
      ) : (
        <Register 
          onToggleForm={handleToggleForm} 
          onRegisterSuccess={handleAuthSuccess}
        />
      )}
    </>
  );
};

export default Auth;