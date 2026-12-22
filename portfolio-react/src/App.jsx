import "./App.css";


import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProjectList from "./components/ProjectList";
import ContactForm from "./components/ContactForm";

function App() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {

        fetch(`${import.meta.env.VITE_API_URL}/api/projects`)
        //fetch("http://localhost:3000/api/projects")
            .then(response => response.json())
            .then(data => {
                setProjects(data);
            });

    }, []);

    return (
        <>
            <Navbar />

            <Home />

            <ProjectList projects={projects} />

            <ContactForm />
        </>
    );

}

export default App;