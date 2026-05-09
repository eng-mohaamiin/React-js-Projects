import React, { useState } from 'react';
// import './Faqs.css'; // external css (optional)

import { faqData } from '../../../Content/FaqInfo';

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="container-faqs">
        <h1 className='text-center text-5xl font-medium mb-10' style={{color:"#002840"}}>Frequently Asked Question</h1>
        <p className='text-center text-gray-500 mb-10'>Here are Frequently Asked Questions(FAQs) based on the information provided about Hirkaab</p>
      {faqData.map((faq, index) => (
        <div key={index} className="faq-item">
          <div
            className={`faq-header ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleFAQ(index)}
          >
            {faq.question}
            <span className="icon">{activeIndex === index ? '-' : '+'}</span>
          </div>
          <div
            className={`faq-content ${activeIndex === index ? 'open' : ''}`}
            style={{
              maxHeight: activeIndex === index ? '500px' : '0',
              transition: 'max-height 0.5s ease, padding 0.5s ease',
              paddingTop: activeIndex === index ? '30px' : '0',
              paddingBottom: activeIndex === index ? '30px' : '0'
            }}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Faqs;
