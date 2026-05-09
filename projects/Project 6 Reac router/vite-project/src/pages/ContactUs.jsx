import React from 'react'

const ContactUs = () => {
  return (
    <div  className='container'>
     <div class="contact-container">
    <h2>Nala Soo Xiriir</h2>
    <form action="#" method="post" class="contact-form">
      <label for="name">Magacaaga:</label>
      <input type="text" id="name" name="name" placeholder="Magacaaga" required />

      <label for="email">Emailkaaga:</label>
      <input type="email" id="email" name="email" placeholder="Emailkaaga" required />

      <label for="message">Fariintaada:</label>
      <textarea id="message" name="message" rows="5" placeholder="Qor fariintaada..." required></textarea>

      <button type="submit">Dir Fariinta</button>
    </form>
  </div>

    </div>
  )
}

export default ContactUs
