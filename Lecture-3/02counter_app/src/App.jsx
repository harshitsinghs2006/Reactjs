import {useState} from 'react'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10)
  
  const addValue = () => {
    counter += 1;
    setCounter(counter);
  }

  const subValue = () => {
    counter -= 1;
    setCounter(counter);
  }

  const resetValue = () => {
    counter = 0; 
    setCounter(counter);
  }


  return (
    <>
    <h1>Hello i am happy</h1>
    <h2>Counter value is -:{counter}</h2>

    <button onClick={addValue}>ADD 1</button><br /><br />

    <button onClick={subValue}>SUB 1</button><br /><br />

    <button onClick={resetValue}>RESET</button><br /><br />
    
      
    </>
  )
}

export default App
