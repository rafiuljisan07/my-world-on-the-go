import React, { useState } from 'react';
import './styles/country.css';

const Country = ({ country, handleVisitedCountries }) => {
    // console.log(country)
    const [visited, setVisited] = useState(false);

    const handleClick = () => {
        // basic system
        // if(visited) {
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        // second system
        // setVisited(visited ? false : true);

        // third system 
        setVisited(!visited)
        handleVisitedCountries(country)
    }

    return (
        <div className={`desh ${visited && 'country-visited'}`}>
            <img style={{ width: '100px', height: '70px', borderRadius: '6px' }} src={country.flags.flags.png} alt="" />
            <div className='description'>
                <div>
                    <h3>Name: {country.name.common}</h3>
                    <p>Capital: {country.capital.capital}</p>
                    <p>Region: {country.region.region}</p>
                </div>
                <div>
                    <p>Area: {country.area.area}</p>
                    <p>Population: {country.population.population}</p>
                    <p>Name code: {country.cca3.cca3}</p>
                </div>
            </div>
            <div>
                <p>{country.area.area > 300000 ? 'Big Country' : 'Small Country'}</p>
                <button onClick={handleClick}>{visited ? 'Visited' : 'Not Visited'}</button>
            </div>
        </div>
    );
};

export default Country;