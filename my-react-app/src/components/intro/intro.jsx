import React from "react";
import "./intro.css";
import { Link } from "react-scroll";
import bg from "../../assets/image.png";
import btnimg from "../../assets/hireme.png";
const Intro = () => {
  return (
    <section id="intro">
      <div className="introContent">
        <span className="hello">Hello!</span>
        <span className="introtext">
          I'm<span className="introName">SHOAIB AHMED</span>
          <br />
          website developer
        </span>
        <p className="introPara">
          I am a skilled web developer with experience in <br/> creating responsive
          websites.
        </p>
        <Link >
        <button className="btn"><img src={btnimg} alt="btnimg" className="btnImg" />Hire me</button>
        </Link>
      </div>
      <img src={bg} alt="profile" className="bg" />
    </section>
  );
};

export default Intro;
