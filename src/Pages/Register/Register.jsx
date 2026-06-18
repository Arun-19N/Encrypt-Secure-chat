import React from 'react'
import  "./Register.css"
import {Link} from "react-router-dom"

const Register = () => {
    
  return (
    <>
       <section className="RegisterSection">
        <div className="register_part  w-100">
         <form className='register-form  col-lg-6 col-md-6 '>
          <h3 className='text-center'>Register Form</h3>
            <div class="mb-3 ">
              <label for="exampleInputEmail1" class="form-label">Email address</label>
              <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
              <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
            </div>
            <div class="mb-3">
              <label for="exampleInputPassword1" class="form-label">Password</label>
              <input type="password" class="form-control" id="exampleInputPassword1"/>
            </div>
           
            <button type="submit" class="btn w-100 btn-primary">Submit</button>
        <div className="register-text mt-3 ">
         <h9 class="ms-0 "> Already have an account  <Link to="/login"> Login </Link>
          </h9>
        </div>
        </form>
       </div>
     </section>
    </>
  )
}

export default Register
