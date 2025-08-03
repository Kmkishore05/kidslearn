import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_icon from '../../assets/white-arrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "a07cc882-9a42-491b-9c42-e80bf0971c55");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      <div className='contact-col'>
        <h3>Send us a message<img src={msg_icon} alt=''/></h3>
        <p>We'd love to hear from you! Whether you have questions, feedback, or need assistance, our team is here to help. Reach out to us by filling out the form below, and we'll get back to you as soon as possible.</p>
        <ul>
            <li><img src={mail_icon} alt=''/>kmkishore05@gmail.com</li>
            <li><img src={phone_icon} alt=''/>+91 9363123864</li>
            <li><img src={location_icon} alt=''/>4/174,Nangavalli main road,mecheri<br/></li>
        </ul>
      </div>
      <div className='contact-col'>
        <form onSubmit={onSubmit}>
            <label>Your Nmae</label>
            <input type='text' name='name' placeholder='Enter your name' required></input>
            <label>Phone Number</label>
            <input type='tel' name='phone' placeholder='Enter your mobile number' required></input>
            <label>Write Your messages here</label>
            <textarea name='message' rows="6" placeholder='Enter your message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit now <img src={white_icon} alt=''/></button>
            
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact;
