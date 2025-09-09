import React, { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const { user, loading, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Quando o componente monta, verifica se há usuário logado
    if (!loading) {
      if (user) {
        // Se há usuário logado, vai direto para o dashboard
        setShowLogin(false);
      }
      setIsInitialLoad(false);
    }
  }, [loading, user]);

  const handleAuthSuccess = () => {
    // Quando login for bem-sucedido, vai para o dashboard
    setShowLogin(false);
  };

  const handleLogout = async () => {
    await logout();
    setShowLogin(true); // Volta para tela de login após logout
  };

  if (loading || isInitialLoad) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="App">
      {showLogin || !user ? (
        <Auth onAuthSuccess={handleAuthSuccess} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;