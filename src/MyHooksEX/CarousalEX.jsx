// import React, { useEffect, useState } from 'react'

// export default function CarousalEX() {
//     let [mydata,setmydata]=useState([]);
//     useEffect(()=>{
//         let handlefetch=async()=> {
//        let res=await fetch("https://fakestoreapi.com/products")
//       let data=await res.json();
//       console.log(data);
//     //   mydata=[...data] //wrong❌❌ approach
//     setmydata([...data]) //correct✔️✔️✔️//fetching data and assiging it to current state
//     console.log("my data after = ",mydata)
//     }
//     handlefetch()

//     },[])
//     let displaydata=()=>{
//         console.log("My data after first render",mydata);
//     }
    
//   return (
//     <div>
//         <h1>Fetching data in React</h1>
//         <button onClick={displaydata}>Fetch data</button>
      
//     </div>
//   )
// }

//2.displaying single image
// import React, { useEffect, useState } from 'react'

// export default function CarousalEX() {
//     let [mydata,setmydata]=useState([]);
//     useEffect(()=>{
//         let handlefetch=async()=> {
//        let res=await fetch("https://fakestoreapi.com/products")
//       let data=await res.json();
//       console.log(data);
//     //   mydata=[...data] //wrong❌❌ approach
//     setmydata([...data]) //correct✔️✔️✔️//fetching data and assiging it to current state
    
//     }
//     handlefetch()

//     },[])
    
    
//   return (
//     <div>
//         <h1>Fetching data in React</h1>
//         {mydata.length>0?(
//             <div>
//             <img src={mydata[0].image} alt="fetchedimages"/>
//         </div>

//         ):<h1>Images are Loading.....</h1>}
        
//     </div>
//   );
// }

//3.displaying mulitiple images
import React, { useEffect, useState } from 'react'

export default function CarousalEX() {
    let [mydata,setmydata]=useState([]);
    let [index,setindex]=useState(0)
    useEffect(()=>{
        let handlefetch=async()=> {
       let res=await fetch("https://fakestoreapi.com/products")
      let data=await res.json();
      console.log(data);
    //   mydata=[...data] //wrong❌❌ approach
    setmydata([...data]) //correct✔️✔️✔️//fetching data and assiging it to current state
    
    }
    handlefetch()

    },[])
    let handlenext=()=>{
        let nextIndex;
        if(index >= mydata.length-1){
            nextIndex=0;
            //// setindex(nextIndex);
        }else{
            // //setindex(index+1);
            //// setindex(nextIndex);
            nextIndex=index+1;
        }
        setindex(nextIndex);
        HTMLFormControlsCollection.log("next:",nextIndex)
        
    };
    let handleprev=()=>{
        if(index <=0){
            setindex(mydata.length-1);
        }else{
        setindex(index-1);
        }


    }
    
    
  return (
    <div>
        <h1>Fetching data in React</h1>
        {mydata.length>0 &&(
            <div>
            <img src={mydata[index].image} alt="fetchedimages" height={500} width={500}/>
            <button onClick={handlenext}>Next Image</button>
            <button onClick={handleprev}>Previous</button>
        </div>
        

        )}
        
    </div>
  );
}



