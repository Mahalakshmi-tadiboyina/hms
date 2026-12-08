
import React, { useContext } from 'react'
import { HelloContext } from './App.jsx'
function Home() {

    const details = useContext(HelloContext)

    return (
        <div>
            <h1>Hospital Management System</h1>
            <h2>Hospital Name:{details.name}</h2>
            <h3>CEO:{details.CEO}</h3>
            <h4>COFounder: {details.CoFounder}</h4>
        </div>

    )
}
export default Home