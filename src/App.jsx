import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h1>Countries are Loading... 🌏🌏🌏</h1>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
