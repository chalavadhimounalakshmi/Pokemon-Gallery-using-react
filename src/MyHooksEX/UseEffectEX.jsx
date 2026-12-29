// import React, { useEffect, useState } from 'react'

// export default function UseEffectEX() {
//     let[count,setcount]=useState("0");
//     useEffect(()=>{
//         // alert("useEffect is Invoke")
//         console.log("Component Rendered:Effect Function is Invoked..")
//     })
//   return (
//     <div>
//         <h1>Use Effect</h1>
//         <h2>Count:{count}</h2>
//         <button onClick={()=>setcount(count+1)}>Increment</button>
      
//     </div>
//   )
// }

//2.
// import React, { useEffect, useState } from 'react'

// export default function UseEffectEX() {
//     let[count,setcount]=useState(0);
//     useEffect(()=>{
//         // alert("useEffect is Invoke")
//         console.log("Component is Mounted..")
//     },[])
//   return (
//     <div>
//         <h1>Use Effect</h1>
//         <h2>Count:{count}</h2>
//         <button onClick={()=>setcount(count+1)}>Increment</button>
      
//     </div>
//   )
// }

//3.
// import React, { useEffect, useState } from 'react'

// export default function UseEffectEX() {
//     let[count1,setcount]=useState(0);
//     
//     useEffect(()=>{
//         // alert("useEffect is Invoke")
//         console.log("count(state) is updated :Component is updated..")
//     },[count1])
//   return (
//     <div>
//         <h1>Use Effect</h1>
//         <h2>Count:{count1}</h2>
//         <button onClick={()=>setcount(count1+1)}>Increment</button>
      
//     </div>
//   )
// }

//4.useeffect with value dependecy array
// import React, { useEffect, useState } from 'react'

// export default function UseEffectEX() {
//     let[count1,setcount1]=useState(0);
//     let[count2,setcount2]=useState(100);
//     useEffect(()=>{
//         // alert("useEffect is Invoke")
//         console.log("count(state) is updated :Component is updated..")
//     },[count1])
//   return (
//     <div>
//         <h1>Use Effect</h1>
//         <h2>Count:{count1}</h2>
//         <h2>count:{count2}</h2>
//         <button onClick={()=>setcount1(count1+1)}>Increment1</button>
//         <button onClick={()=>setcount2(count2+1)}>Increment2</button>
      
//     </div>
//   )
// }

//unmount with useeffect
// import React from 'react'
// import ComponentLife from "./ComponentLife";
// export default function UseEffectEX() {
//     let [show,setshow]=useState(true);
//     let handleshow=()=>{
//         // setshow(false);
//         setshow(!show);
//     }
//   return (
//     <div>
//         {show ? <ComponentLife/> :null }
//         <button onClick={handleshow} >Hide</button>
      
//     </div>
//   )
// }



