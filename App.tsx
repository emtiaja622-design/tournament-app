
import React, { useContext } from 'react';
import { AppContext } from './contexts/AppContext';
import UserApp from './user/UserApp';
import AdminApp from './admin/AdminApp';
import Auth from './pages/Auth';

const App: React.FC = () => {
  const { auth } = useContext(AppContext);

  if (!auth.isAuthenticated) {
    return <Auth />;
  }

  if (auth.user?.isAdmin) {
    return <AdminApp />;
  }

  return <UserApp />;
};

export default App;
