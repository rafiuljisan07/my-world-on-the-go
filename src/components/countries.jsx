import React, { use } from 'react';
import Country from './Country';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    const countriesData = countries.countries;
    return (
        <div>
            <h1>All Countries: {countriesData.length}</h1>
            {
                countriesData.map(country => <Country country={country}></Country>)
            }
        </div>
    );
};

export default Countries;