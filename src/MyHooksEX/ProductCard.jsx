//using props to display on productcard
// import React from 'react'

// export default function ProductCard(props) {
//   return (
//     <div>
//       <img src={props.image} alt={props.mytitle}/>
//       <h2>{props.mytitle}</h2>
//       <h3>price:{props.myprice}</h3>
//       <h4>category:{props.mycategory}</h4>
//     </div>
//   )
// }

//////adding css to the fakestoreapi using props above code 

import React from 'react';
import './ProductCard.css';

export default function ProductCard(props) {
    return (
        <div className="product-card">

            <div className="product-image">
                <img src={props.image} alt={props.mytitle} />
            </div>

            <h2>{props.mytitle}</h2>

            <h3>₹ {props.myprice}</h3>

            <p>{props.mycategory}</p>

        </div>
    );
}


