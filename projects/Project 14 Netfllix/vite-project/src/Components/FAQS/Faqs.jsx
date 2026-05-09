import React from 'react'
import faqData from "../../content/faq.json"
import Faq from './Faq'

const Faqs = () => {
  return (
    <>
      <div>
        <h1 className='text-4xl font-semibold text-center pt-28 pb-6'>Frequently Asked question</h1>
        {faqData.map((faq)=>(
            <Faq key={faq.id}  {...faq} />
        ))}
        </div>
    </>
  )
}

export default Faqs
