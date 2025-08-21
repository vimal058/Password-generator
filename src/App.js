import './App.css';
import { useState } from 'react';
import {UC, LC, NC, SC} from './data/PassChar';




function App() {

  let [uppercase, setUppercase]=useState(false)
  let [lowercase, setLowercase]=useState(false)
  let [number, setNumber]=useState(false)
  let [symbols, setSymbols]=useState(false)
  let [passwordLen, setPasswordLen]=useState(10)
  let [fPass, setFpass]=useState('')

  let createPassword=()=>{
    let finalPass='';
    let charSet='';
    if(uppercase || lowercase || number || symbols){
      if(uppercase) charSet+=UC;
      if(lowercase) charSet+=LC;
      if(number) charSet+=NC;
      if(symbols) charSet+=SC;

      for(let i=0;i<passwordLen;i++){
        finalPass += charSet.charAt(Math.floor(Math.random()*charSet.length))
      }
      setFpass(finalPass)
    
    }else{
      alert("Please Select one CheckBox....!")
    }

  }

  let copyPass=()=>{
    navigator.clipboard.writeText(fPass)
  }
  return (
    <>
     <div className='passwordBox'>
      <h2>Password Generator</h2>

      <div className='passwordBoxin'>
        <input type='text' value={fPass} readOnly/> <button onClick={copyPass}>Copy</button>
      </div>

      <div className='passLength'>
        <label>Password Length</label>
        <input type="number" max={20} min={10} value={passwordLen} onChange={(event)=>setPasswordLen(event.target.value)}/>
      </div>

      <div className='passLength'>
        <label>Including UpperCase</label>
        <input type="checkbox" checked={uppercase} onChange={()=>setUppercase(!uppercase)}/>
      </div>

      <div className='passLength'>
        <label>Including LowerCase</label>
        <input type="checkbox" checked={lowercase} onChange={()=>setLowercase(!lowercase)}/>
      </div>

      <div className='passLength'>
        <label>Including Numbers</label>
        <input type="checkbox" checked={number} onChange={()=>setNumber(!number)}/>
      </div>

      <div className='passLength'>
        <label>Including Symbols</label>
        <input type="checkbox" checked={symbols} onChange={()=>setSymbols(!symbols)}/>
      </div>

      <button className='btn' onClick={createPassword}>Generate Password</button>
     </div>
    </>
  );
}

export default App;
