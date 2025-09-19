import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    const countriesData = countries.countries;

    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries)
    }
    const style = { border: '2px solid', padding: '20px', borderRadius: '10px' }
    return (
        <div style={style}>
            <h1>All Countries : {countriesData.length}</h1>
            <h2>Visited Countries : {visitedCountries.length}</h2>
            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className='desh-container'>
                {
                    countriesData.map(country =>
                        <Country
                            key={country.ccn3.ccn3}
                            country={country}
                            handleVisitedCountries={handleVisitedCountries}
                            >
                        </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;