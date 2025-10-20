import React from "react";
import "./skills.css";
import UIDesign from "../../assets/ui-design.png";
import WebDesign from "../../assets/website-design.png";
import AppDesign from "../../assets/app-design.png";

const skills = () => {
  return (
    <section id="skills">
      <span className="skillTitle">What I do</span>
      <span className="skillDesc">
        Iam a skilled and passionate web developer with expertise in creating
        responsive and user-friendly websites. I specialize in front-end
        development using HTML, CSS, and JavaScript, and have experience working
        with popular frameworks like React and Angular. I am dedicated to
        delivering high-quality code and ensuring optimal performance across
        different devices and browsers.
      </span>
      <div className="skillBars">
        <div className="skillBar">
            <img src={UIDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
                <h1>UI/UX 
                implementation</h1>
                <p>This is a demo content, you can write your own content here!</p>
            </div>
        </div>
        <div className="skillBar">
            <img src={WebDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
                <h1>interactive website interface</h1>
                <p>This is a demo content, you can write your own content here</p>
            </div>
        </div>
        <div className="skillBar">
            <img src={AppDesign} alt="" className="skillBarImg" />
            <div className="skillBarText">
                <h1>web app development</h1>
                <p>This is a demo content, you can write your own content here</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default skills;
