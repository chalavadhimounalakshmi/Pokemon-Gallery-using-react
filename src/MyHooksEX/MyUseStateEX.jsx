// import React from 'react'

// export default function MyUseStateEX() {
//     let [name,setName]=useState("hero")
//   return (
//     <div>
//         <h1>Nmae:{name}</h1>
      
//     </div>
//   )
// }

//count code using usestate 

// import React, { useState } from 'react'

// export default function MyUseStateEX() {

//     let [count, setCount] = useState(0);

//     let handleIncrement = () => {
//         setCount(count + 1);
//     };

//     let handleDecrement = () => {
//         setCount(count - 1);
//     };

//     let handleReset = () => {
//         setCount(0);
//     };

//     return (
//         <div>
//             <h1>Count: {count}</h1>

//             <button onClick={handleIncrement}>Increment</button>

//             <button onClick={handleDecrement}>Decrement</button>

//             <button onClick={handleReset}>Reset</button>
//         </div>
//     )
// }

// //with trinary operator
// import React, { useState } from 'react'

// export default function MyUseStateEX() {
//     let [name,setname]=useState("hero");
//   return (

//     <div>
//         <h1>Nmae:{name}</h1>
//         <button onClick>Chage</button>
      
//     </div>
//   )
// }

// //change name using props
// import React from 'react'

// export default function MyUseStateEX(props) {
//     let handleprop=()=>{
//         props.name="FEA"

//     }
//   return (
//     <div>
//         <h1>Name:{props.name}</h1>
//         <button onClick={handleprop}>change</button>
      
//     </div>
//   )
// }

//
// //storing props in state
// import React,{usestate} from 'react'

// export default function MyUseStateEX(props) {
//     let [state,setstate]=usestate(props.name);
//     let handlestate=()=>{
//         setstate("FEA");
//     };
//   return (
//     <div>
//         <h1>Name:{state}</h1>
//         <button onClick={handlestate}>change</button>
      
//     </div>
//   )
// }

//storing in objects

// import React,{useState} from 'react'

// export default function MyUseStateEX() {
//     ///declaring object
//     let person={
//         name:"hero",
//         age:21,

//     };
//     ///passing object as argument to usestate
//     let [myobj,setobj] =useState(person);
//     let handleobject=()=>{
//         setobj({name:"Zero",age:28});
//     };
//   return (
//     <div>
//         <h1>Name:{myobj.name}</h1>
//         <h2>Age:{myobj.age}</h2>
//         <button onClick={handleobject}>Change Object</button>
      
//     </div>
//   );
// }

//change only 1 value with using set operator
// import React,{useState} from 'react'

// export default function MyUseStateEX() {
//     ///declaring object
    
//     ///passing object as argument to usestate
//     let [myobj,setobj] =useState({name:"hero",age:21,course:"Backend"});
//     let handleobject=()=>{
//         let newobj={...myobj};
//         newobj.course="Frontend";
//         setobj(newobj);
//     };
//   return (
//     <div>
//         <h1>Name:{myobj.name}</h1>
//         <h2>Age:{myobj.age}</h2>
//         <h2>Course:{myobj.course}</h2>
//         <button onClick={handleobject}>Change Object</button>
      
//     </div>
//   );
// }

//
//change only 1 value with using set operator

// import React, { useState } from 'react';

// export default function MyUseStateEX() {

//     // Declaring object
//     let product = {
//         name: "laptop",
//         price: 45000,
//         Ram: "8GB",
//     };

//     let [myobj, setobj] = useState(product);

//     let handleobject = () => {
//         let newobj = { ...myobj };

//         newobj.price = 60000,
//         newobj.name="Mobile";

//         setobj(newobj);
//     };

//     return (
//         <div>
//             <h1>Name: {myobj.name}</h1>
//             <h2>Price: {myobj.price}</h2>
//             <h2>RAM: {myobj.Ram}</h2>

//             <button onClick={handleobject}>
//                 Change Object
//             </button>
//         </div>
//     );
// }

//
// import React, { useState } from 'react';

// export default function MyUseStateEX() {

//     // Declaring object
//     let fruits = [
//          "Apple",
//          "Banana",
//          "Mango",
//     ];

//     let [myarray, setarray] = useState(fruits);

//     let handlearray = () => {
//         let newarray = [ ...myarray ];

//         newarray[1]= ["D"]

//         setarray(newarray);
//     };

//     return (
//         <div>
//             <h1>Array</h1>
//             {/* <h2>{myarray}</h2> */}
//             <ol>
//                 {myarray.map((cv,i)=>{
//                     return <li key={i}>{cv}</li>;

//                 })}
//             </ol>

//             <button onClick={handlearray}>
//                 Change Array
//             </button>
//         </div>
//     );
// }

//practise (toogle functionality)
// import React ,{useState}from 'react'

// export default function MyUseStateEX() {
// let [bulb,setBulb]=useState(false);
// let handletoggle=()=>{
//     setBulb(!bulb);
// }

//   return (
//     <div>
//         <h1>{bulb ? "BULB ON 💡":"BULB OFF 😡" }</h1>
//         <button onClick={handletoggle}>Click me</button>
      
//     </div>
//   );
// }

//registration form
// import React,{useState} from 'react'

// export default function MyUseStateEX() {
// let [name,setname]=useState("");

// let handleName=(e)=>{
//   setname(e.target.value)
// }

// let handlesubmit=(e)=>{
//   e.preventDefault();
//   console.log("User Name:",name)

// }


//   return (
//     <div>
//       <form onSubmit={handlesubmit}>
//         <label >Name:</label>
//         <input type="text"  required onChange={handleName}/>
//         <input type="submit" value="login"/>
//       </form>
      
//     </div>
//   )
// }

//increment program
// import React, { useState } from 'react'

// export default function MyUseStateEX() {
//   let [count,setcount]=useState(0);
//   let handleIncrement=()=>{
//     setcount(count+1);

//   };
//   let handledecrement=()=>{
//     setcount(count-1);

//   };
//   let handlereset=()=>{
//     setcount(0);

//   };
//   return (
//     <div>
//       <h1>Increment In React</h1>
//       <h2>Count:{count}</h2>
//       <button onClick={handleIncrement}>Increment</button>
//       <button onClick={handledecrement}>Decrement</button>
//       <button onClick={handlereset}>reset</button>

      
//     </div>
//   )
// }

//props 
import React from 'react'

export default function MyUseStateEX(props) {
  return (
    <div>
      <h2>Name:{props.name}</h2>
      <h2>Age:{props.age}</h2>
      <h2>Course:{props.course}</h2>
      
    </div>
  );
}








