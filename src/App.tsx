import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { User } from './components/UsersRolesPage';
import './App.css';

const App: React.FC = () => {
  const [loggedUser, setLoggedUser] = useState<User | null>(null);

  if (!loggedUser) {
    return <Login onLogin={(user) => setLoggedUser(user)} />;
  }

  return <Dashboard onLogout={() => setLoggedUser(null)} user={loggedUser} />;
};

export default App;
