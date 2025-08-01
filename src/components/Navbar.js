import React from 'react';
import profilepic from '../assets/saleem passphoto.jpg'
import './Navbar.css'; // Import Navbar specific styles

const Navbar = () => {
    return (
        <header id="header">
            <div className="header-inner-container">
                <div className="header-content-wrapper">
                    <div className="navbar-name">
                      <img src={profilepic} alt="Saleem" className="navbar-profile-pic" />
                      <span>Shaik Saleem</span>
                    </div>
                    <nav className="main-nav">
                        <div className="nav-links-wrapper">
                            <a href="#about" className="nav-link">About</a>
                            <a href="#experience" className="nav-link">Experience</a>
                            <a href="#skills" className="nav-link">Skills</a>
                            <a href="#projects" className="nav-link">Projects</a>
                            <a href="#education" className="nav-link">Education</a>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
