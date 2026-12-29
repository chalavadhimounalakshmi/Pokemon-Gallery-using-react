// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
// import React from 'react'
// import MyUseStateEX from './MyHooksEX/MyUseStateEX'

// export default function App() {
//   return (
//     <div>
//       <MyUseStateEX />
//     </div>
//   )
// }

////change name using props
// import React from 'react'
// import MyUseStateEX from './MyHooksEX/MyUseStateEX'

// export default function App() {
//   return (
//     <div>
//       <MyUseStateEX 
//       name="INNo"/>
//     </div>
//   )
// }

//storing obbject
// import React from 'react'
// import MyUseStateEX from './MyHooksEX/MyUseStateEX'

// export default function App() {
//   return (
//     <div>
//       <MyUseStateEX 
//       />
//     </div>
//   )
// }

// //react form
// import React,{Component} from 'react'
// import ReactForm from './MyHooksEX/ReactForm'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//       <ReactForm/>
        
//       </div>
//     )
//   }
// }

//conditional rendering
// import React,{Component} from 'react'
// import ReactForm from './MyHooksEX/ConditionalRenderingEX'

// export default class App extends Component {
//   render() {
//     return (
//       <div>
//       <ReactForm/>
        
//       </div>
//     )
//   }
// }

//Component Life cycle

// import React, { Component } from 'react';
// import ComponentLife from './MyHooksEX/ComponentLife';

// class App extends Component {

//     render() {
//         return (
//             <div>
//                 <ComponentLife />
//             </div>
//         );
//     }
// }

// export default App;

//initialisation
// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(props){
//     super(props)
//     this.state={
//       count:0,
//     };
//     console.log("Constructor called...")
//   }
//   componentDidMount(){
//     console.log("Component Did Mount is Called...")
//   }
//   render() {
//     console.log("Render Method is Called..")
//     return (
//       <>
//       <h1>Welcome</h1>

        
//       </>
//     )
//   }
// }

//2
// import React, { Component } from 'react';
// import ComponentLife from './MyHooksEX/ComponentLife';

// export default class App extends Component {

//     constructor(props) {
//         super(props);

//         this.state = {
//             count: 0,
//         };

//         console.log("App: Constructor called...");
//     }

//     componentDidMount() {
//         console.log("App: Component Did Mount is Called...");
//     }

//     render() {
//         console.log("App: Render Method is Called..");

//         return (
//             <>
//                 <h1>Welcome</h1>
//                 <ComponentLife />
//             </>
//         );
//     }
// }

// //update stage in component life cycle chaging statee

// import React, { Component } from 'react';


// export default class App extends Component {

//     constructor(props) {
//         super(props);

//         this.state = {
//             count: 0,
//         };

//         console.log("App: Constructor called...");
//     }

//     componentDidMount() {
//         console.log("App: Component Did Mount is Called...");
//     }
//     componentDidUpdate() {
//         console.log("App: Component Did Update is Called...");
//     }

//     render() {
//         console.log("App: Render Method is Called..");

//         return (
//             <>
//                 <h1>count:{this.state.count}</h1>
//                 <button onClick={()=>{
//                   this.setState({count:this.state.count+1})
//                 }}>Increment</button>
                
//             </>
//         );
//     }
// }

// ////update stage in component life cycle chaging props
// import React, { Component } from 'react'
// import ComponentLife from './MyHooksEX/ComponentLife'

// export default class App extends Component {
//   constructor(){
//     super(props);
//     this.state={
//       count:0,
//     }

    
//   }
  

//   render() {
//     return (
//       <div>
//         <ComponentLife count={this.state.count}/>
//         <button onClick={()=>this.setState({
//           count:this.state.count+1})}></button>Increment
        
        
//       </div>
//     )
//   }
// }

//unmount
// import React, { Component } from 'react'
// import ComponentLife from './MyHooksEX/ComponentLife';
// export default class App extends Component {
//   constructor(props){
//     super(props);
//     this.state={
//       show:true,
//     }
//   }
//   handleshow=()=>
//     this.setState({show:false});
//   render() {
//     return (
//       <div>
//         {this.state.show===true ?
//         <ComponentLife/>:null}
//         <button onclick={this.handleshow}>Show&hide</button>
        
//       </div>
//     )
//   }
// }

//
// import React, { Component } from 'react'
// import ComponentLife from './MyHooksEX/ComponentLife';
// export default class App extends Component {
//   constructor(props){
//     super(props);
//     this.state={
//       show:true,
//     }
//   }
//   handleshow=()=>{
//     if(this.state.show===true){
//       this.setState({show:false});
//     }else{
//       this.setState({show:true})
//     }
//   }
    
//   render() {
//     return (
//       <div>
//         {this.state.show===true ?
//         <ComponentLife/>:null}
//         <button onclick={this.handleshow}>Show&hide</button>
        
//       </div>
//     )
//   }
// }

//concised form
// import React, { Component } from 'react'
// import ComponentLife from './MyHooksEX/ComponentLife';
// export default class App extends Component {
//   constructor(props){
//     super(props);
//     this.state={
//       show:true,
//     }
//   }
//   handleshow=()=>{
//     this.setState({show:!this.state.show})
//   }
    
//   render() {
//     return (
//       <div>
//         {this.state.show===true ?
//         <ComponentLife/>:null}
//         <button onclick={this.handleshow}>Show&hide</button>
        
//       </div>
//     )
//   }
// }

//useEffect examples
// import React from 'react'
// import UseEffectEX from './MyHooksEX/UseEffectEX';
// export default function App() {
//   return (
//     <div>
//       <UseEffectEX/>
//     </div>
//   )
// }

//practise (toogle functionality)
// import React from 'react';
// import MyUseStateEX from './MyHooksEX/MyUseStateEX';

// function App() {
//     return (
//         <div>
//             <MyUseStateEX />
//         </div>
//     );
// }

// export default App;

//props
// import React from 'react';
// import MyUseStateEX from './MyHooksEX/MyUseStateEX';

// function App() {
//     return (
//         <div>
//             <h1>Student Details</h1>
//             <MyUseStateEX name="Lakshmi" age={22} course="python"/><hr/>
//             <MyUseStateEX name="mouna" age={21} course="react"/><hr/>
//             <MyUseStateEX name="Lucky" age={23} course="java"/><hr/>
            
//         </div>
//     );
// }

// export default App;

//carousal example
// import React from 'react'
// import CarousalEX from './MyHooksEX/CarousalEX';

// export default function App() {
//   return (
//     <div>
//         <CarousalEX/>
      
//     </div>
//   )
// }

//Axios Example
// import React from 'react'
// import AxiosEX from './MyHooksEX/AxiosEX';

// export default function App() {
//   return (
//     <div>
//       <AxiosEX/>
      
//     </div>
//   )
// }

//pokeman code

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PokemanCard from './Pokeman/PokemanCard.jsx';
import './App.css';

export default function App() {

    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchPokemon = async () => {

            try {

                let response = await axios.get(
                    'https://pokeapi.co/api/v2/pokemon?limit=151'
                );

                setPokemon(response.data.results);
                setLoading(false);

            } catch (err) {

                console.log(err);
                setError('Failed to fetch Pokemon data.');
                setLoading(false);

            }

        };

        fetchPokemon();

    }, []);

    return (

        <div className="app">

            <header className="header">
                <h1>POKÉMON GALLERY</h1>
                <p>Explore the First Generation Pokémon</p>
            </header>

            <main className="gallery-container">

                {loading && (
                    <div className="loading">
                        <div className="loader"></div>
                        <h2>Loading Pokémon...</h2>
                    </div>
                )}

                {error && (
                    <div className="error">
                        <h2>Oops!</h2>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && (

                    <div className="pokemon-grid">

                        {pokemon.map((item, index) => (

                            <PokemanCard
                                key={item.name}
                                pokemon={item}
                                index={index}
                            />

                        ))}

                    </div>

                )}

            </main>

        </div>

    );

}


