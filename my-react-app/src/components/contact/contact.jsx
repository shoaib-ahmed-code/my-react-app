import React, { useRef } from "react";
import "./contact.css";
import Walmart from '../../assets/walmart.png';
import Adobe from '../../assets/adobe.png';
import Microsoft from '../../assets/microsoft.png';
import Facebook from '../../assets/facebook.png';
import FacebookIcon from '../../assets/facebook-icon.png';
import InstagramIcon from '../../assets/instagram.png';
import YoutubeIcon from '../../assets/youtube.png';
import TwitterIcon from '../../assets/twitter.png';
import emailjs from '@emailjs/browser';
const Contact = () => {
  const form = useRef();
    const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_p591m9a', 'template_irln0f9', form.current, {
        publicKey: 'uAYqmxwyY-Hfvt8h-',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          e.target.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <section id="contactPage">
      <div id="clients">
        <h1 className="contactpageTitle">My Client</h1>
        <p className="clientDesc">
          I had the opportunity to work with a diversegroup of companies.some of
          the notable companies I have worked include
        </p>
        <div className="clientImgs">
            <img src={Walmart} alt="" className="clientImg" />
            <img src={Facebook} alt="" className="clientImg" />
            <img src={Adobe} alt="" className="clientImg" />
            <img src={Microsoft} alt="" className="clientImg" />
        </div>
      </div>
      <div id="contact">
        <h1 className="contactTitle">Contact Me</h1>
        <span className="contactDesc">
          please fill the form below to get in touch with me
        </span>
        <form action="" className="contactForm" ref={form} onSubmit={sendEmail}>
          <input type="text" className="name" placeholder="enter your name" name="your_name"/>
          <input type="email" className="email" placeholder="enter your email here" name='your_email'/>
          <textarea className="msg" name="message" rows="5" placeholder="your message"></textarea>
          <button type="submit" value="send" className="submitBtn">Submit</button>
          <div className="links">
            <img src={FacebookIcon} alt="" className="link" />
            <img src={InstagramIcon} alt="" className="link" />
            <img src={YoutubeIcon} alt="" className="link" />
            <img src={TwitterIcon} alt="" className="link" />
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
