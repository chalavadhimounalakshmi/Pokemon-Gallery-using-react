// //1.cobditional rendering
// import React from 'react'


// export default function ConditionalRenderingEX() {
//     let name="";
//     if(false){
//         name="hero";
//     }else{
//         name="Zero";
//     }
//   return (
//     <div>
//         <h1>Conditional Rendering</h1>
//         <h2>Name:{name}</h2>
      
//     </div>
//   )
// }

///
// //2.cobditional rendering (based on condition we displaying )
// import React from 'react'
// export default function ConditionalRenderingEX() {
//     if(true){
//        return ( <div>
//         <h1>Conditional Rendering</h1>
//         <h2>Condition:True</h2>

        
      
//     </div>
//        )

//     }else{
//         return(
//         <div>
//             <h1>Conditional Rendering</h1>
//             <h2>Condition:False</h2>
//         </div>
//         );
//     }
  
    
  
// }

//
// //2.cobditional rendering (based on condition we displaying ) with components
// import React from 'react'
// import TrueComp from "./TrueComp";
// import FalseComp from "./FalseComp";
// export default function ConditionalRenderingEX() {
//     if(true){
//         return <TrueComp/>;
       
// }else{
//     return <FalseComp/>;
// }
// }

//3.
//3.cobditional rendering (based on condition we displaying ) with components with if else
// import React from 'react'
// import TrueComp from "./TrueComp";
// import FalseComp from "./FalseComp";

// export default function ConditionalRenderingEX() {
//     let [ans,setAns]=usestate(true);
//     if(ans){
//         <div>
//             <TrueComp/>
//             <button onClick={()=>{
//                 setAns(false)}>Change</button>
//             }
//         </div>
//     }


// //4.with ternary operator
// import React from 'react'

// export default function ConditionalRenderingEX() {
//     // let ans=false;
//     let ans=true;
//   return <div>{ans ? <h1>Hello Hero</h1>:<h1>Hello Zero</h1>}</div>;

  
// }

// ////5.with logical AND
// import React from 'react'

// export default function ConditionalRenderingEX() {
//     // let ans=true;
//     let ans=false;
//     return ( <div>
//         <h1 >Conditional Rendering</h1> 
//         <h2>{ans && <h1>Hero</h1>}</h2>
//         </div>
//     )

  
// }


//
////6.with logical OR(Displaying defeualt value)
//if the left side dta has value or it is true,it will be displayed and if left side value is falsy right side value will be displayed
import React from 'react'

export default function ConditionalRenderingEX() {
    let age="20"
    return ( 
    <div>
        <h1 >Conditional Rendering</h1> 
        <h2>{false || "hero"}</h2>
         <h2>{age ||<h1>Age={age}</h1>}</h2>
        </div>
    )

  
}
    