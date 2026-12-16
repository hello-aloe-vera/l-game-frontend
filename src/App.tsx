import { Route, Routes } from 'react-router-dom';
import { AppBar } from './components/appBar';
import { AccountList } from './pages/accountList';  
import { Computer } from './pages/computer';
import { Home } from './pages/home';
import { LogIn } from './pages/logIn';
import { Menu } from './pages/menu';
import { PlayerMatch } from './pages/playerMatch';
import { ProfilePage } from './pages/profilePage';
import { Queue } from './pages/queue';
import { SignUp } from './pages/signUp';

function App() {
  return (
    <>
    <AppBar />
    <main className="page">
    <Routes>
      <Route index element={<Home />} />
      <Route path="/account-list" element={<AccountList />} />
      <Route path="/sign-up" element={<SignUp />} /> 
      <Route path="/log-in" element={<LogIn />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/computer" element={<Computer />} />
      <Route path="/player-match" element={<Queue />} />
      <Route path="/player-match/:code" element={<PlayerMatch />} />
      <Route path="/profile-page" element={<ProfilePage />} />
    </Routes>
    </main>
    </>
  );
}



export default App;
