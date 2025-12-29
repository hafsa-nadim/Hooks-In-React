// import React , {useRef} from "react";

// function InputFocus(){

//   const inputData = useRef();
//   const handleBtn = ()=>{
//     inputData.current.focus();
//   }

//   return(
//     <div>
//    <input type="text" ref={inputData} placeholder="Enter Your Name"/>
//    <button onClick={handleBtn}>Focus me</button>
//     </div>
//   )
// }

// export default InputFocus;

// export default Timer;


// function Hooks(){
//   const [name , setName] = useState('Champs');

//   useEffect(()=>{
//     document.title = `Hello, ${name}`;
//   },[name]);


//   return(
//     <div>
//       <p>My Name is {name}</p>
//       <button onClick={()=> setName('Heros')}>Change Title</button>
//     </div>
//   )
// }
// export default Hooks;
  
// function Hooks (){

//   useEffect(()=>{
//     alert('Hello 👋🏻 Welcome To my Page 🌺');
//   },[]);


//   return(
//     <h1>We're Learning React Hooks</h1>
//   )
// }
// export default Hooks;

// import { useRef, useState } from "react";
// import './App.css';

// function App() {
//   const nameRef = useRef();
//   const emailRef = useRef();
//   const [data, setData] = useState({});

//   function submit(e) {
//     e.preventDefault();
//     setData({
//       name: nameRef.current.value,
//       email: emailRef.current.value,
//     });
//   }

//   return (
//     <div className="container">
//       <form className="form" onSubmit={submit}>
//         <h2>Simple Form</h2>

//         <input ref={nameRef} placeholder="Name" />
//         <input ref={emailRef} placeholder="Email" />

//         <button>Submit</button>

//         {data.name && (
//           <div className="output">
//             <p><b>Name:</b> {data.name}</p>
//             <p><b>Email:</b> {data.email}</p>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// }

// export default App;


import {useRef , useState} from 'react';
import './App.css';

function App(){
  const nameRef = useRef();
  const emailRef = useRef();
  const [data , setData] = useState({});

  function submit(e){
    e.preventDefault();
setData({
  name:nameRef.current.value ,
  email: emailRef.current.value
})
 }

  return(
 <div className="container">
  <form className="form" onSubmit={submit}>
    <h1>Simple Form:</h1>
   <input type="text" placeholder='Enter Your Name' ref={nameRef}/>
   <input type="email" placeholder='Enter Your Email' ref={emailRef} />
   <button>Submit</button>

   {data.name && (
    <div className="output">
      <p><b>Name:</b>{data.name}</p>
      <p><b>Email:</b>{data.email}</p>
    </div>
   )}
  </form>
 </div>
  )
}
export default App;