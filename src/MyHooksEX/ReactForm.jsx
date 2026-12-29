//1.recatform using class component

// import React, { Component } from 'react'

// export default class ReactForm extends Component {
//     constructor(props){
//         super(props);
//         this.state={
//             uname:"",
//         };

//     }
//     handleName=(e)=>{
//         // console.log(e.target.value)
//         this.setState({uname:e.target.value});
//     };
//     handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("User name:",this.state.uname)

//     };

//     render() {
//     return (
//       <div>
//         <h1>React Form</h1>
//         <form onSubmit={this.handleSubmit}>
//             <label>User Name:</label>
//             <input type="text" onChange={this.handleName}/><br/>
//             <input type="submit" value="login"/>
//         </form>
        
//       </div>
//     )
//   }
// }

// //react form using functionl component
// import React,{useState} from 'react'

// export default function ReactForm() {
//     let [uname,setName]=useState("");
//     let handleName=(e)=>{
//         ///console.log(e.target.value)
//         setName(e.target.value)
//     };
//     let handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("UserName:",uname)
//     };
//   return (
//     <div>
//         <h1>Form Handling with functional Component</h1>
//         <form onSubmit={handleSubmit}>
//             <label>User name:</label>
//             <input type="text" onChange={handleName}/>
//             <br/>
//             <input type="submit" value="login"/>
//         </form>
      
//     </div>
//   );
// }

//
// //react form using functionl component with 2 fields
// import React,{useState} from 'react'
// import { use } from 'react';

// export default function ReactForm() {
//     let [uname,setName]=useState("");
//     let [email,setemail]=useState("");
//     let [pswd,setpswd]=useState("");

//     let handleName=(e)=>{
//         ///console.log(e.target.value)
//         setName(e.target.value)
//     };

//        let  handlemail=(e)=>{
//             setemail(e.target.value)
//         };

//        let  handlepswd=(e)=>{
//             setpswd(e.target.value)
        
//     };

//     let handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("UserName:",uname)
//         console.log("Email:",email)
//         console.log("Password:",pswd)
//     };
//   return (
//     <div>
//         <h1>Form Handling with functional Component</h1>
//         <form onSubmit={handleSubmit}>
//             <label>User name:</label>
//             <input type="text" onChange={handleName}/>
//             <br/>
//             <label>Email</label>
//             <input type="email" name="email" onChange={handlemail}/>
//             <br/>
//             <label>Password</label>
//             <input type="pswd" name="password" onChange={handlepswd}/>
//             <br/>
//             <input type="submit" value="login"/>
//         </form>
      
//     </div>
//   );
// }

//
//react form using class component with 2 fields
// import React, { Component } from 'react'

// export default class ReactForm extends Component {
//     constructor(props){
//         super(props);
//         this.state={
//             uname:"",
//             email:"",
//             age:"",
//         };

//     }
//     handleName=(e)=>{
//         // console.log(e.target.value)
//         this.setState({uname:e.target.value});
//     };
//     handleemail=(e)=>{
//         this.setState({email:e.target.value});
//     }
//     handleage=(e)=>{
//         this.setState({age:e.target.value});
//     }
//     handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("User name:",this.state.uname)
//         console.log("Email:",this.state.email)
//         console.log("Age:",this.state.age)

//     };

//     render() {
//     return (
//       <div>
//         <h1>React Form</h1>
//         <form onSubmit={this.handleSubmit}>
//             <label>User Name:</label>
//             <input type="text" onChange={this.handleName}/><br/>
//             <label>Email</label>
//             <input type="text" onChange={this.handleemail}/><br/>
//             <label>Age</label>
//             <input type="text" onChange={this.handleage}/><br/>

//             <input type="submit" value="login"/>
//         </form>
        
//       </div>
//     )
//   }
// }


// // display data on ui using react form using conditional rendering
// import React,{useState} from 'react'

// export default function ReactForm() {
//     let [uname,setName]=useState(""); //handle name field
//     let[submited,setSubmit]=useState(false) //handle form submission(it wells whether form is submitted or not)
//     let[email,setemail]=useState("");
//     let handleName=(e)=>{
//         ///console.log(e.target.value)
//         setName(e.target.value)
//     };
//     let handleemail=(e)=>{
//         setemail(e.target.value)
//     };
//     let handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("UserName:",uname)
//         setSubmit(true)
//         console.log("UserName:",email)
//     };
//   return (
//     <>
//         <h1>Form </h1>
//         {submited ? <h2>Welcome{uname}</h2>:<h2>Welcome</h2>}
//         <form onSubmit={handleSubmit}>
//             <label>User name:</label>
//             <input type="text" onChange={handleName}/>
//             <br/>
//             <label>Email:</label>
//             <input type="text" onChange={handleemail}/>
//             <br/>
//             <input type="submit" value="login"/>
//         </form>

//         {submited &&
//     <div>
//         <h1>OutPut</h1>
//         <h2>User Name:{uname}</h2>
//         <h2>Email:{email}</h2>
//     </div>
// }

//     {/* //here we are using conditional rendering with logical and  to display data on uI in form data */}
//     {/* {submited &&
//     <div>
//         <h1>OutPut</h1>
//         <h2>User Name:{uname}</h2>
//     </div>

//     } */}
//      {/*//here we are using conditional rendering with ternary operator  to display data on uI in form data*/}

      
//     </>
//   );
// }

//when we enter second data or  odify data  when click login only that has to be display
// display data on ui using react form using conditional rendering
// import React,{useState} from 'react'

// export default function ReactForm() {
//     let [uname,setName]=useState(""); //handle name field
//     let[submited,setSubmit]=useState(false) //handle form submission(it wells whether form is submitted or not)
//     let[email,setemail]=useState("");
//     //this is used to display name when we submit only
//     let[displayname,setdisplayname]=useState("");
//     let handleName=(e)=>{
//         ///console.log(e.target.value)
//         setName(e.target.value)
//     };
//     let handleemail=(e)=>{
//         setemail(e.target.value)
//     };
//     let handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("UserName:",uname)
//         setSubmit(true)
//         console.log("UserName:",email)
//         setdisplayname(uname)
//     };
//   return (
//     <>
//         <h1>Form </h1>
//         {submited ? <h2>Welcome {displayname} </h2>:<h2>Welcome</h2>}
//         <form onSubmit={handleSubmit}>
//             <label>User name:</label>
//             <input type="text" onChange={handleName} required/>
//             <br/>
//             <label>Email:</label>
//             <input type="text" onChange={handleemail} required/>
//             <br/>
//             <input type="submit" value="login"/>
//         </form>

//         {submited &&
//     <div>
//         <h1>OutPut</h1>
//         <h2>User Name:{displayname}</h2>
//         <h2>Email:{email}</h2>
//     </div>
// }

//     </>
//   );
// }



///handle multiple fields in usestate in single object with using spread operator
import React,{useState} from 'react'

export default function ReactForm() {
    let [formdata,setformdata]=useState({uname:"",mail:""});
    let handleName=(e)=>{
        setformdata({...formdata,uname:e.target.value});///
    };
    let handlemail=(e)=>{
        setformdata({...formdata,mail:e.target.value});
    };
    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log("UserName:",formdata.uname)
         console.log("UserName:",formdata.mail)
    };
  return (
    <div>
        <h1>Form </h1>
        <form onSubmit={handleSubmit}>
            <label>User name:</label>
            <input type="text" onChange={handleName}/>
            <br/>
            <label>Email:</label>
            <input type="text" onChange={handlemail}/>
            <br/>
            <input type="submit" value="login"/>
        </form>
      
    </div>
  );
}
