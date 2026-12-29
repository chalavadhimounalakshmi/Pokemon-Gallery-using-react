// import React from 'react'
// import axios from "axios";

// export default function AxiosEX() {
//     //by using fetch
//     //// let handlefetch=()=>{
//     //     fetch('https://fakestoreapi.com/products').then((res)=>{
//     //         return res.json();
//     //     })
//     //     .then((data)=>{
//     //         console.log(data);
//     //     });
//    // // }
//    //using axios with then and catch
// //    let handlefetch=()=>{
//     //using axios with promise
//     //// axios.get('https://fakestoreapi.com/products').then((res)=>{
//     //       console.log(res.data);
//     //       })
//     // .catch((err)=>{
//     //     console.log(err)
//     //// });
//     //using axios with async and await(concised code)
//      let handlefetch=async()=>{
//    let res= await axios.get('https://fakestoreapi.com/products')
//    let mydata=res.data;
//    console.log(mydata)
  
//    };

//   return (
//     <div>
//         <h1>Axios Example</h1>
//         <button onClick={handlefetch}>Fetch data</button>
      
//     </div>
//   )
// }

//to display axios on webpage 
// import React, { useEffect, useState } from 'react'
// import axios from "axios";

// export default function AxiosEX() {
//     let [products,setproducts]=useState([]);
//     useEffect(()=>{
//         let handlefetch=async()=>{
//         let res= await axios.get('https://fakestoreapi.com/products')
//         let mydata=res.data;
//         console.log(mydata)
//         setproducts(mydata);
  
//     };
//     handlefetch();

//     },[])
    

//   return (
//     <div>
//         <h1>Axios Example</h1>
//         {/* ///here we use condational rendering display data */}

//         {/* <h3>{products.length>0 && <h3>{products[0].title}</h3>}</h3> */}


//         {/* //here we are using map to display all titles */}
//         <h3>{products.length>0 &&(

//          <ol>
//             {products.map((cv,i)=>{
//             return <li key={i}>{cv.id}</li>;
//         })}
//         </ol>
//     )}
//         </h3>




        
      
//     </div>
//   )
// }

//using props to display on productcard
// import React, { useEffect, useState } from 'react'
// import axios from "axios";
// import ProductCard from './ProductCard';

// export default function AxiosEX() {
//     let [products,setproducts]=useState([]);
//     useEffect(()=>{
//         let handlefetch=async()=>{
//         let res= await axios.get('https://fakestoreapi.com/products')
//         let mydata=res.data;
//         console.log(mydata)
//         setproducts(mydata);
  
//     };
//     handlefetch();

//     },[])
    

//   return (
//     <div>
//         <h1>Axios Example</h1>
//         {/* ///here we use condational rendering display data */}

//         {/* <h3>{products.length>0 && <h3>{products[0].title}</h3>}</h3> */}


//         {/* //here we are using map to display all titles */}
        
//         <h3>
//             {products.length>0 &&(
//          <div>
         
//             {products.map((cv,i)=>{
//                 return(
            
//                 <ProductCard 
//                 image={cv.image}
//                 mytitle={cv.title} 
//                 myprice={cv.price}
//                 mycategory={cv.category}
//                 />
//                 );
//         })}
//         </div>
//     )}
//         </h3>
// </div>
//   )
// }

////adding css to the fakestoreapi using props above code 
import React, { useEffect, useState } from 'react';
import axios from "axios";
import ProductCard from './ProductCard';
import './AxiosEX.css';

export default function AxiosEX() {

    let [products, setproducts] = useState([]);

    useEffect(() => {
        let handlefetch = async () => {
            let res = await axios.get('https://fakestoreapi.com/products');
            let mydata = res.data;
            console.log(mydata);
            setproducts(mydata);
        };

        handlefetch();
    }, []);

    return (
        <div className="axios-page">

            <h1 className="axios-heading">Our Products</h1>
            <p className="axios-subheading">
                Explore our latest collection
            </p>

            <div className="axios-product-container">
                {products.map((cv, i) => {
                    return (
                        <ProductCard
                            key={cv.id}
                            image={cv.image}
                            mytitle={cv.title}
                            myprice={cv.price}
                            mycategory={cv.category}
                        />
                    );
                })}
            </div>

        </div>
    );
}


// //sending data to the server(fakestoreapi)
// import React from 'react'
// import axios from "axios";


// export default function AxiosEX() {
//     let handleget= async ()=>{
//     let res=await axios.get("https://fakestoreapi.com/products");
//     console.log(res.data);
//     };
//     let handlepost= async ()=>{
//     let res=await axios.post("https://fakestoreapi.com/products",{
//        title: 'hero T-Shirts ',
//        price: 8000,
//        description: 'Slim-fitting style, contrast raglan long sleeve, t…e round neckline includes a three-button placket.',
//        category: "men's clothing",     
//         });
//         console.log(res.data);
//     };
//   return (
//     <div>
//         <button onClick={handleget}>Get data</button>
//         <button onClick={handlepost}>Send data</button>
      
//     </div>
//   )
// }


//
//sending data to the server(pokemon)
// import React from 'react'
// import axios from "axios";


// export default function AxiosEX() {
//     let handleget= async ()=>{
//     let res=await axios.get("https://pokeapi.co/api/v2/pokemon");
//     console.log(res.data);
//     };
//     let handlepost= async ()=>{
//     let res=await axios.post("https://pokeapi.co/api/v2/pokemon",{
//        title: 'hero T-Shirts ',
//        price: 8000,
//        description: 'Slim-fitting style, contrast raglan long sleeve, t…e round neckline includes a three-button placket.',
//        category: "men's clothing",     
//         });
//         console.log(res.data);
//     };
//   return (
//     <div>
//         <button onClick={handleget}>Get data</button>
//         <button onClick={handlepost}>Send data</button>
      
//     </div>
//   )
// }



