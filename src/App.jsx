import { useState } from 'react'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import './App.css'
import Nav from './commponents/Nav/Nav.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'  

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
  <body>
    
   <Nav/>

  </body>
   
 
   </>
  )
}

export default App
