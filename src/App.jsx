import Header from './components/Header.jsx'
import Footer  from './components/Footer.jsx'
import SectionCart from './components/cart/SectionCart.jsx'
import Login from './login/Login.jsx'
import { useState } from 'react'
import LogoutButton from './components/Button.jsx'


function App() {

   const [isLogin, setIsLogin] = useState(localStorage.getItem("login") === "true");

   const handleLogout = () => {
    localStorage.removeItem("login");
    setIsLogin(false);
  };
   const handleLogin = () => {
    localStorage.setItem("login", "true");
    setIsLogin(true);
  };
    if (!isLogin) {
    return <Login onLogin={handleLogin} />;
  }



  return (
    <>
    <Header/>
    <SectionCart/>
    <LogoutButton onLogout={handleLogout} />
     <Footer className="fixed bottom-0"/>

    </>
  )
}

export default App;



