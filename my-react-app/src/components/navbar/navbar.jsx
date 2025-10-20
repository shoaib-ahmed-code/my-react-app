import React from "react";
import { useState } from "react";
import "./navbar.css";
import logo from "../../assets/logo.png";
import { Link } from "react-scroll";
import contactImg from "../../assets/contact.png";
import Menu from "../../assets/menu.png";

const Navbar = () => {
  const [showMenu, setShowMenu]=useState(false);
  return (
    <>
      <nav className="navbar">
        <img src={logo} alt="logo" className="logo" />
        <div className="desktopmenu">
          <Link
            activeClass="active"
            to="intro"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="desktopmenuitem"
          >
            Home
          </Link>
          <Link
            activeClass="active"
            to="clients"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="desktopmenuitem"
          >
            Clients
          </Link>
          <Link
            activeClass="active"
            to="skills"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="desktopmenuitem"
          >
            About
          </Link>
          <Link
            activeClass="active"
            to="works"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="desktopmenuitem"
          >
            Portfolio
          </Link>
        </div>
        <button className="desktopmenubtn" onClick={()=>{
          document.getElementById("contact").scrollIntoView({behavior:"smooth"})
        }}>
          <img src={contactImg} alt="contact" className="desktopmenuimg" />
          contact me
        </button>
        <img src={Menu} alt="Menu" className="MobMenu" onClick={()=>setShowMenu(!showMenu)}/>
        <div className="navMenu" style={{display:showMenu?'flex':'none'}}>
          <Link
            activeClass="active"
            to="intro"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="menuItem"
            onClick={()=>setShowMenu(false)}
          >
            Home
          </Link>
          <Link
            activeClass="active"
            to="clients"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="menuItem"
            onClick={()=>setShowMenu(false)}
          >
            Clients
          </Link>
          <Link
            activeClass="active"
            to="skills"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="menuItem"
            onClick={()=>setShowMenu(false)}
          >
            About
          </Link>
          <Link
            activeClass="active"
            to="works"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="menuItem"
            onClick={()=>setShowMenu(false)}
          >
            Portfolio
          </Link>
          <Link
            activeClass="active"
            to="contact"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="menuItem"
            onClick={()=>setShowMenu(false)}
          >
            Contact
          </Link>
          </div>
      </nav>
    </>
  );
};

export default Navbar;
