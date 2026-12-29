//1.mounting

// import React, { Component } from 'react';

// export default class ComponentLife extends Component {

//     constructor(props) {
//         super(props);

//         this.state = {
//             name: "hero",
//         };

//         console.log("Constructor called");
//     }

//     render() {
//         console.log("Render Called");

//         return (
//             <div>
//                 <h1>Component Life Cycle</h1>
//                 <h2>Hello {this.state.name}</h2>
//             </div>
//         );
//     }
// }

2.
// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(props){
//     super(props)
//     this.state={
//       count:0,
//     };
//     console.log("Comp:Constructor called...")
//   }
//   componentDidMount(){
//     console.log("comp:Component Did Mount is Called...")
//   }
//   render() {
//     console.log("Comp:Render Method is Called..")
//     return (
//       <>
//       <h1>Component Life Cylcle</h1>

        
//       </>
//     )
//   }
// }

////update stage in component life cycle chaging props
// import React, { Component } from 'react'

// export default class ComponentLife extends Component {
//   componentDidUpdate(){
//     console.log("Update")
//   }
//   render() {
//     console.log("Render");
//     return (
//       <div>
//         <h1>Component Life Cycle</h1>
//         <h1>myCount:{this.props.count}</h1>
        
//       </div>
//     )
//   }
// }

//unmount
// import React, { Component } from 'react'

// export default class ComponentLife extends Component {
//   componentDidMount(){
//     console.log("Comp:Component Did Mount is Called..")
//   }
//   componentWillUnmount(){
//     console.log("comp:Component will Unmount is called..")
//   }
//   render() {
//     return (
//       <div>
//         <h1>Component Life Cycle</h1>
//       </div>
//     )
//   }
// }

//ummount with useeffect
import React,{useEffect} from 'react'

export default function ComponentLife() {
  useEffect(()=>{
    console.log("Component is moounted...");
    return ()=>{
      console.log("Component will ummount..")
    };
  },[])
  return (
    <div>
      <h1>I am Component Life Cylcle</h1>
      
    </div>
  )
}








