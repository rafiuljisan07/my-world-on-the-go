import React from 'react';
import './styles/country.css'

const Country = ({country}) => {
    console.log(country)
   
    return (
        <div className='desh'>
            <img style={{width:'100px', height: '70px'}} src={country.flags.flags.png} alt="" />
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
    );
};

export default Country;