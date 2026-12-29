
import React from 'react';
import './PokemanCard.css';

export default function PokemanCard({ pokemon, index }) {

    const pokemonId = index + 1;

    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

    const name = pokemon.name.toUpperCase();

    return (

        <div className="pokemon-card">

            <div className="pokemon-card-inner">

                {/* Front Side */}

                <div className="pokemon-card-front">

                    <div className="card-top">
                        <span>POKÉMON • PREMIUM</span>
                    </div>

                    <div className="pokemon-image">
                        <img
                            src={image}
                            alt={pokemon.name}
                            loading="lazy"
                        />
                    </div>

                    <div className="pokemon-number">
                        #{String(pokemonId).padStart(3, '0')}
                    </div>

                    <h3>{name}</h3>

                </div>

                {/* Back Side */}

                <div className="pokemon-card-back">

                    <div className="back-star">✦</div>

                    <h2>POKÉMON</h2>

                    <div className="back-line"></div>

                    <h3>EVOLUTION COLLECTION</h3>

                    <p>✦ PREMIUM CARD ✦</p>

                </div>

            </div>

        </div>

    );

}
