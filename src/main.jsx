import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Alumnos } from "./vista/Alumnos"
import { Home } from "./vista/Home"
import { Nuevo } from "./vista/Nuevo";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/alumnos" element={<Alumnos />} />
            <Route path="/nuevo" element={<Nuevo />} />
        </Routes>
    </BrowserRouter>
);