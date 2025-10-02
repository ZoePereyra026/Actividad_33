import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import UserInfo from './components/UserInfo';

function App() {
  const [view, setView] = useState('login');
  const [userData, setUserData] = useState({});

  return (
    <div id="root">
      <div className="container">
        <nav className="nav">
          <button onClick={() => setView('login')}>Login</button>
          <button onClick={() => setView('register')}>Register</button>
        </nav>

        {view === 'login' && <Login onSubmit={setUserData} setView={setView} />}
        {view === 'register' && <Register onSubmit={setUserData} setView={setView} />}
        {view === 'user' && <UserInfo data={userData} />}
      </div>
    </div>
  );
}

export default App
