import { useState } from 'react'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import './App.css'
import Nav from './commponents/Nav/Nav.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'  
import { HashRouter } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   {/* <HashRouter> */}

  <body>
    
   <Nav/>

  </body>

   {/* </HashRouter> */}
   
 
   </>
  )
}

export default App
