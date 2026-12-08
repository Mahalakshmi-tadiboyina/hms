import React,{createContext} from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home.jsx"
import Doctors from "./Doctors.jsx"
import Patients from "./Patients.jsx"
import Login from "./Login.jsx"
import Navbar from "./Navbar.jsx"
import Notfound from "./Notfound.jsx"
import SinglePatient from "./SinglePatient.jsx"
import SingleDoctor from "./SingleDoctor.jsx"
import ProtectedRoute from "./ProtectedRoute.jsx"

export const HelloContext = createContext();

function App() {
    const HosipitalInfo = {
        name:"API hospital",
        CEO:"Jenny",
        CoFounder:"Manvik",
    };
    return (
        <HelloContext.Provider value={HosipitalInfo}>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/doctors" element={<ProtectedRoute><Doctors /></ProtectedRoute>} />
                    <Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
                    <Route path="/login" element={<Login/>} />
                    <Route path="*" element={<Notfound />} />
                    <Route path="/patients/:id" element={<ProtectedRoute><SinglePatient/></ProtectedRoute>}/>
                    <Route path="/doctors/:id" element={<ProtectedRoute><SingleDoctor/></ProtectedRoute>}/>
                </Routes>
            </BrowserRouter>
        </HelloContext.Provider>
    )
}
export default App