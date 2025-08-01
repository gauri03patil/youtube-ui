import React, { useState, useEffect } from 'react';
import './navbar.css';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardVoiceIcon from '@mui/icons-material/KeyboardVoice';
import YouTubeIcon from '@mui/icons-material/YouTube';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Link, useNavigate } from 'react-router-dom';
import Login from '../Login/login';
import axios from 'axios';

const Navbar = ({ setSideNavbarFunc, sideNavbar }) => {
  const [userPic, setUserPic] = useState("https://th.bing.com/th/id/OIP.Wy2uo_y-ttULYs4chLmqSAAAAA?rs=1&pid=ImgDetMain");
  const [navbarModal, setNavbarModal] = useState(false);
  const [login, setLogin] = useState(false);
  const [isLogedIn, setIsLogedIn] = useState(false);
  const navigate = useNavigate();

  const handleClickModal = () => {
    setNavbarModal(prev => !prev);
  };

  const sideNavbarFuncToggle = () => {
    setSideNavbarFunc(!sideNavbar);
  };

  const handleProfile = () => {
    const userId = localStorage.getItem("userId");
    navigate(`/user/${userId}`);
    setNavbarModal(false);
  };

  const setLoginModal = () => {
    setLogin(false);
  };

  const onclickOfPopUpOption = (button) => {
    setNavbarModal(false);
    if (button === "login") {
      setLogin(true);
    } else {
      localStorage.clear();
      getLogoutFun();
      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 2000);
    }
  };

  const getLogoutFun = async () => {
    axios.post("http://localhost:4000/auth/logout", {}, { withCredentials: true })
      .then(() => console.log("Logout"))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    const userProfilePic = localStorage.getItem("userProfilePic");
    setIsLogedIn(localStorage.getItem("userId") !== null);
    if (userProfilePic !== null) {
      setUserPic(userProfilePic);
    }
  }, []);

  return (
    <div className='navbar'>
      {/* Left */}
      <div className="navbar-left">
        <div className="navbar-hamburger" onClick={sideNavbarFuncToggle}>
          <MenuIcon sx={{ color: "white" }} />
        </div>
        <Link to={'/'} className="navbar-logo-box">
          <YouTubeIcon sx={{ fontSize: "34px" }} />
          <div className="navbar-logo-text">YouTube</div>
        </Link>
      </div>

      {/* Middle */}
      <div className="navbar-middle">
        <div className='navbar-search-box'>
          <input type='text' placeholder='Search' className='navbar-search-input' />
          <div className='navbar-search-icon'><SearchIcon sx={{ fontSize: 28, color: "white" }} /></div>
        </div>
        <div className="navbar-mic-icon">
          <KeyboardVoiceIcon sx={{ color: "white" }} />
        </div>
      </div>

      {/* Right */}
      <div className="navbar-right">
        <Link to={'/763/upload'}>
          <VideoCallIcon sx={{ fontSize: 30, cursor: "pointer", color: "white" }} />
        </Link>
        <NotificationsIcon sx={{ fontSize: 30, cursor: "pointer", color: "white" }} />
        <img
          onClick={handleClickModal}
          src={userPic}
          className='navbar-right-logo'
          alt='User'
        />

        {navbarModal && (
          <div className='navbar-modal'>
            {isLogedIn && <div className="navbar-modal-option" onClick={handleProfile}>Profile</div>}
            {isLogedIn && <div className="navbar-modal-option" onClick={() => onclickOfPopUpOption("logout")}>Logout</div>}
            {!isLogedIn && <div className="navbar-modal-option" onClick={() => onclickOfPopUpOption("login")}>Login</div>}
          </div>
        )}
      </div>

      {login && <Login setLoginModal={setLoginModal} />}
    </div>
  );
};

export default Navbar;
