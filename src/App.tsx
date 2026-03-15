import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import AccountCreation from './pages/AccountCreation';
import Home from './pages/Home';
import Matchmaking from './pages/Matchmaking';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import { useStore } from './store/useStore';
import { socket } from './lib/socket';

export default function App() {
  const user = useStore((state) => state.user);

  useEffect(() => {
    if (user) {
      socket.connect();
      socket.emit('update_profile', user);
    } else {
      socket.disconnect();
    }
  }, [user]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#030014] text-slate-50 font-sans selection:bg-violet-500/30 overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/create-account" element={<AccountCreation />} />
          <Route path="/home" element={<Home />} />
          <Route path="/matchmaking" element={<Matchmaking />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
