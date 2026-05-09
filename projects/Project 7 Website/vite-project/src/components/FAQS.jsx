import React from 'react'
import Title from './Title'

const FAQS = () => {
  return (


  <>
  
  <Title title="Hirkaab Academy -FAQS" />
  
     <section class="faq bg-light">
    <div class="container-faqs">
      <h3 class="text-xl text-center">Frequently Asked Questions</h3>

      {/* <!-- faq-content  --> */}
      <div class="faq-content">
        <div class="faq-group">
          <div class="faq-group-header">
            <h4 class="text-md">
              Imisa bilood ayay soconaayaa Courseska?
            </h4>
            <i class="fas fa-minus"></i>
          </div>
          <div class="faq-group-body open">
            <p>
              Courseska Waxa ay soconaayaa muddo 8 bilood oo isku xeran waa ka yaraan karta wayna ka baddan kartaa.
            </p>
          </div>
        </div>

        <div class="faq-group">
          <div class="faq-group-header">
            <h4 class="text-md">
              Qaab Noocee ayaan lacagta Ku bixin kartaa?
            </h4>
            <i class="fas fa-plus"></i>
          </div>
          <div class="faq-group-body">
            <p>
              Waxaad ku bixin karta EVC, E-Dahab Numberkaan Somtel: +252 624459166, Hormuud: +252 614459166.
            </p>
          </div>
        </div>

        <div class="faq-group">
          <div class="faq-group-header">
            <h4 class="text-md">
              Imisa Course ayaan Qaadanaayaa?
            </h4>
            <i class="fas fa-plus"></i>
          </div>
          <div class="faq-group-body">
            <p>
              Web Development waxaa ku qaadanaysaa 7 course oo ah bilow ilaa dhamaad.
            </p>
          </div>
        </div>

        <div class="faq-group">
          <div class="faq-group-header">
            <h4 class="text-md">
              Course ka Xigga waa courses-ka?
            </h4>
            <i class="fas fa-plus"></i>
          </div>
          <div class="faq-group-body">
            <p>
              Courseska xiga oo haddii aad ku jirtay qeybta Advanced Price waa Graphic Design, Web Design oo kala ah Course-ka Adobe Illustrator iyo Wordpress.
            </p>
          </div>
        </div>

        <div class="faq-group">
          <div class="faq-group-header">
            <h4 class="text-md">Downloadable Resources sideen ku heli karaa?</h4>
            <i class="fas fa-plus"></i>
          </div>
          <div class="faq-group-body">
            <p>
              Waxaa kuu soo marsiinaynaa Github-ka Qeybta Code-ka iyo Qeybaha kale google drive.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</>
  )
}

export default FAQS
