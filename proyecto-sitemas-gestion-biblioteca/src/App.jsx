import { BrowserRouter, Routes, Route } from "react-router-dom";

import TablaUsuarios from "./components/Usuarios/TablaUsuarios";
import ActualizarUsuarios from "./components/Usuarios/ActualizarUsuarios";
import TablaAutores from "./components/Autores/TablaAutores";
import ActualizarAutores from "./components/Autores/ActualizarAutores";
import TablaCategorias from "./components/Categorias/TablaCategorias";
import ActualizarCategorias from "./components/Categorias/ActualizarCategorias";
import TablaLibros from "./components/Libros/TablaLibros";
import ActualizarLibros from "./components/Libros/ActualizarLibros";
import TablaPrestamos from "./components/Prestamos/TablaPrestamos";
import ActualizarPrestamos from "./components/Prestamos/ActualizarPrestamos";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/usuarios" element={<TablaUsuarios></TablaUsuarios>} />
                <Route path="/actualizar-usuarios/:id" element={<ActualizarUsuarios></ActualizarUsuarios>} />
                <Route path="/autores" element={<TablaAutores></TablaAutores>} />
                <Route path="/actualizar-autores/:id" element={<ActualizarAutores></ActualizarAutores>} />
                <Route path="/categorias" element={<TablaCategorias></TablaCategorias>} />
                <Route path="/actualizar-categorias/actualizar/:id" element={<ActualizarCategorias></ActualizarCategorias>}/>
                <Route path="/libros" element={<TablaLibros></TablaLibros>} />
                <Route path="/actualizar-libros/actualizar/:id" element={<ActualizarLibros></ActualizarLibros>} />
                <Route path="/prestamos" element={<TablaPrestamos></TablaPrestamos>} />
                <Route path="/actualizar-prestamos/actualizar/:id" element={<ActualizarPrestamos></ActualizarPrestamos>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
