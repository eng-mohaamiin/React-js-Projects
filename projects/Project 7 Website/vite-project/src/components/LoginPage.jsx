import React, { useState } from 'react'
import Title from './Title'

const LoginPage = () => {
    
    let [state,setState] = useState(false)
  return (
    <>
    <Title title="Hirkaab Academy -Login" />
     <div class="container-login bg-light">
        <div class="well">
            <>
            {/* true  */}
             {
              state ? 
              <> 
                 <h1>SingUP</h1>
            <form action="#" method="post">
                <div>
                   
                    <input type="text" name="login-email" id="login-email" required />
                    <label for="login-useremail">Name</label>
                </div>
                <div>
                    <input type="password" name="login-pwd" id="login-pwd" required/>
                    <label for="login-pwd">E-mail</label>
                </div>
                <div>
                    <input type="password"  required/>
                    <label >Password</label>
                </div>
                  
                  <button class="button" id="btn-submit">SingUp<span class="button--text"></span> </button>
            </form>
            <p>All ready have an account? <span onClick={()=> setState(false)}>Sign Up</span>.</p>
                    </>


                    // else  false
                    : 

                    <>
                    <h1>Login</h1>
            <form action="#" method="post">
                
                <div>
                    <input type="password" name="login-pwd" id="login-pwd" required/>
                    <label for="login-pwd">E-mail</label>
                </div>
                <div>
                    <input type="password"  required/>
                    <label >Password</label>
                </div>
                  
                  <button class="button" id="btn-submit">Login<span class="button--text"></span></button>
            </form>
            <p>All ready have an account? <spaan onClick={()=> setState(true)}>Sign Up</spaan>.</p>
                    </>
                }

            </>
               
            


                
            

            
        </div>
    </div>
</>
  )
}

export default LoginPage
