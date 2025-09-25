import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setChar] = useState(false);
  const [password, setPassword] = useState("");

  const PasswordRef = useRef(null);

  const copyPassword = useCallback(()=>{
    PasswordRef.current?.select();
    // PasswordRef.current?.setSelectionRange(0,5);
    window.navigator.clipboard.writeText(password);
  },[password]);

  let Password_generator = useCallback(()=>{
    let pass = "";
    let char = "ABCEDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";


    if(number){
      char += "0123456789";
    }

    if(character){
      char += "@#$%^&*()_+";
    }

    for(let i=1; i <= length; i++){
        let passwordIndex = Math.floor(Math.random() * char.length + 1);
        pass += char.charAt(passwordIndex);
    }
    

    setPassword(pass);



  },[length,number,character,setPassword]);

  useEffect(()=>{
    Password_generator();
  },[number,length,character,Password_generator]);
  
  return (
    <>
      <div className="container">
        <h1 className="text-center text-danger fw-bold">Password Generator</h1>
        <form action="">

          <div className="mb-1 d-flex gap-2">
            <input type="text" ref={PasswordRef}  readOnly name="" id="" placeholder='Password' className='w-75 py-2 px-2 rounded text-black outline-0 bg-transparent border-2 border-primary' value={password}  />
            <button type='button' className="btn btn-success" onClick={copyPassword}>Copy</button>
          </div>

          <div className="mb-3 d-flex gap-3">
            <input type="range" name="" min={6} max={100} id="" value={length} onChange={(e)=> {setLength(Number(e.target.value))}}/>
            <label htmlFor="" className="form-label fw-bold fs-5">Length {length}</label>

            <div className="d-flex align-items-center gap-2">
              <input type="checkbox" name="" id="" className='' onChange={()=>{
                setNumber((prev) => !prev) }} />
              <label htmlFor="" className="form-label fw-bold fs-5 text-primary">Number</label>
            </div>

            {/* Character field  */}
             <div className="d-flex align-items-center gap-2">
              <input type="checkbox" name="" id="" className=''  onChange={()=>{setChar((prev) => !prev)}} />
              <label htmlFor="" className="form-label fw-bold fs-5 text-primary">Character</label>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default App

