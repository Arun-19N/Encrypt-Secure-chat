import React from 'react';
import {BrowserRouter,Route,Routes,Link} from "react-router-dom"
import Home from '../../Pages/Home/Home';
import Login from '../../Pages/Login/Login';
import Register from '../../Pages/Register/Register';
import './Nav.css';
import Logo from "../../Logo/LogoR.png"

const Nav = () => {

  return (

    <>
    <BrowserRouter>
   
      <nav class="navbar navbar-expand-lg  ">
  <div class="container-fluid">
    <Link class="navbar-brand" to="/"> <img className='logo img-fluid max-width:100%'   style={{ maxWidth: "120px" }} src={Logo} alt="" /> </Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class=" navbar-nav">
        <li class="nav-item">
          <Link to={'/'} class="nav-link active" aria-current="page" href="#">Home</Link>
        </li>
      </ul>
      <ul className=' ms-auto gap-2 navbar-nav'>
        <li class="nav-item  nav-log-button ">
          <Link to={"/login"} class="nav-link" href="#">Login</Link>
        </li>
        <li class="nav-item  nav-sign-button">
          <Link to='/register' class="nav-link" href="#">Register</Link>
        </li>
      </ul>
    </div>
    </div>
     </nav>

     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
     </Routes>
      </BrowserRouter>
    </>

  )

}

export default Nav
