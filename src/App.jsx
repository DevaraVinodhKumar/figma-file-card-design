import React from 'react'
import { Tours } from './Components/Tours';
import './App.css'

export const App = () => {
  return (
    <div className='App'>
      <h2 className='h'>Our Tours</h2>
      <div className='compo'>
        <Tours/>
        <Tours/>
        <Tours/>
        <Tours/>
        <Tours/>
      </div>
    </div>
  )
}
