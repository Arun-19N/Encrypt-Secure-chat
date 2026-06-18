import React, { useState } from 'react'
import './Login.css'
import { Link } from "react-router-dom"

const Login = () => {
  const [emai,setEmail] = useState("")
  const [password,setPassword] = useState("")


  const handleSubmit = (e) =>{
      e.preventDefault()
      
  }

  return (

    <>
    
     <section className="LoginSection">
       <div className="login_part  w-100">
         <form className='login-form  col-lg-4 col-md-4 '>
          <h3 className='text-center'>Login Form</h3>
            <div class="mb-3 ">
              <label for="exampleInputEmail1" class="form-label">Email address</label>
              <input type="email" required class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
              <div id="emailHelp" class="form-text text-white">We'll never share your email with anyone else.</div>
            </div>
            <div class="mb-3">
              <label for="exampleInputPassword1" class="form-label">Password</label>
              <input type="password" required class="form-control" id="exampleInputPassword1"/>
            </div>
            
           <div className="login_button w-100 text-center" >
            <button type="submit" class="btn  btn-primary">Submit</button>
           </div>
        <h9> Don't have an account <Link to="/register" >Register</Link></h9>
        </form>
       </div>
     </section>
      
    </>

  )
}

export default Login
