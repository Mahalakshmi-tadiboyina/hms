import React,{useState} from "react"
import { useNavigate } from "react-router-dom"
function Login() {
    const [username, setUsername] = useState("")
    const navigate = useNavigate()
    function handleChage(e){
        setUsername(e.target.value)
    }
    function handleSubmit(){
        alert('Form submitted succesfully');
        localStorage.setItem("username", username)
        navigate('/')
    }
    return (
        <>
            <h1>Signup Form</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Enter your username"
                value={username}
                name="username"
                onChange={handleChage}
                />
                <button>Log In</button>
            </form>
            <h1>{username}</h1>
        </>
    )
}

export default Login