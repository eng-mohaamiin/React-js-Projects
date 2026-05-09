import React from 'react'
import "./contact.css"
import mssg_icon from "../../assets/msg-icon.png"
import mail_icon from "../../assets/mail-icon.png"
import phone_icon from "../../assets/phone-icon.png"
import location_icon from "../../assets/location-icon.png"
import white_arrow from "../../assets/white-arrow.png"

const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1e89ab19-17ed-41a3-9001-d4b4a1103ede");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
      event.target.reset()
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      <div class="contact-col">
        <h3>Send us a message <img src={mssg_icon} alt=""/></h3>
        <p>Feel free to reach out through contact  form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
        <ul>
            <li> <img src={mail_icon} alt=""/> Contact@amiinkhan@gmail.com</li>
            <li> <img src={phone_icon} alt=""/>+252 612396531</li>
            <li> <img src={location_icon} alt=""/>77 Massachusetts Amiin, CambridgeMA 02139, Somali Afgoi</li>
        </ul>
      </div>
      <div class="contact-col">
        <form   onSubmit={onSubmit}>
            <label >Your Name</label>
            <input type="text" name='name' placeholder='Enter Your Name' required/>
            <label>Phone Number</label>
            <input type="tel" name='phone' placeholder='Enter Your Mobile'/>
            <label >Write Your Message</label>
            <textarea name="message" id="" rows="6"placeholder='Enter Your Message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt=""/></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
