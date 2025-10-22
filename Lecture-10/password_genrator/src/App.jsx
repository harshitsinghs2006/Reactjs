import './App.css'
import { useState, useCallback } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const[numberALlowed, setNumberAllowed] = useState(false)
  const[charAllowed, setCharAllowed] = useState(false)
  const[Password, setPassword] = useState("") // We could also use any default password

  const passwordgenrator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberALlowed){
       str += "0123456789";
    }
    if(charAllowed) {
      str +="!@#$%&*?/|;:";
    }
    for(let i=0; i<= Array.length; i++) {
      let char = Math.floor(Math.random() * str.length+1);
      pass = str.charAt(char);  
    }
    setPassword(pass);
    

  }, [length, numberALlowed, charAllowed, setPassword])
  
  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange bg-gray-800
      '>test</div>
    </>
  )
}

export default App
