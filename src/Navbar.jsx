import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
function Navbar(){
    const user=localStorage.getItem('username');
    const navigate=useNavigate()
    function handleLogout(){
        localStorage.removeItem('username');
        navigate('/login')
    }
    return(
        <div className='navbar'>
            <Link to="/">Home</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/patients">Patients</Link>
            {
                user?
                <>
                <button onClick={handleLogout}>Logout</button>
                <h4>{user}</h4>
                </>
                :
                <Link to="/login">Login</Link>
            }
        </div>
    )
}
export default Navbar