import React from 'react';

const Form = () => {
  return (
    <div className="form-container">
      <h2>Nala Soo Xiriir</h2>
      <form action="#" method="post">
        <label htmlFor="name">Magacaaga:</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="email">Emailkaaga:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="message">Fariintaada:</label>
        <textarea id="message" name="message" rows="5" required></textarea>

        <button className='submit' type="submit">Dir Fariinta</button>
      </form>
    </div>
  );
};

export default Form;
