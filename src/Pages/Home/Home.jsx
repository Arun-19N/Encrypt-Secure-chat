import React from 'react';
import "./Home.css";
import img from '../Home/Mockup Container.png'
import SplitText from './SplitText.jsx';
import {Link} from 'react-router-dom'

const Home = () => {



   const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

  return (

    <>
    
      
    <main>

       <section className="Home_section  conatiner ">
          <div className="Home_part mt-lg-2 mt-md-2 mt-1 ">
             {/* Hero__section     */}

             <div className="Hero_section mx-auto     row ">
                
                <div className="Hero_section_content
                        pt-5
                        text-white
                        d-flex
                        flex-column
                        justify-content-center
                        align-items-center
                        align-items-lg-start
                        align-items-md-start
                        text-lg-start
                        text-md-start
                        text-center
                        col-md-6
                        col-lg-6
                        order-lg-2
                        order-md-2
                        order-1
                        ">
                  <div className="end-crypt-text">
                    End-to-End Encrypted
                  </div>
                   <h1 className='h1 mt-lg-0 mt-md-0 mt-2'>
                      Connect freely. <br />
                     <span className='title_span'>
                       Chat securely.
                       </span>  
                   </h1>
                   <p className='Hero__para_content '>Keep Your Personal and professional chats completely private.A modern messaging exprience build  on foundation of absolute security</p>
                   <div className="Hero_downloade_button ">
                    <Link to='/'>
                    <button className=" m-2 downloade_button">
                      Downloade the App
                    </button>  
                    </Link>

                    <Link to={'/register'}>
                    <button className=" m-2 downloade_button">
                      Chatting now on Web
                    </button>
                    </Link>
                   </div>
                 </div>
                 <div className="  Hero_section_img  col-md-6 col-lg-6 d-flex justify-content-center order-lg-1
                 order-md-1 order-2 mt-lg-5 mt-md-5 mt-0">
                       <img src={img} alt="" className='m-auto floating' />
                 </div>

             </div>
          </div>
       </section>

    </main>

  
      
       
    </>

  )
}

export default Home
