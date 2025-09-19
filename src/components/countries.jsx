import React, { use } from 'react';
import Country from './Country';

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise);
    const countriesData = countries.countries;
    const style = {border:'2px solid', padding: '20px', borderRadius: '10px'}
    return (
        <div style={style}>
            <h1>All Countries: {countriesData.length}</h1>
            {
                countriesData.map(country => <Country key={country.ccn3.ccn3} country={country}></Country>)
            }
        </div>
    );
};

export default Countries;