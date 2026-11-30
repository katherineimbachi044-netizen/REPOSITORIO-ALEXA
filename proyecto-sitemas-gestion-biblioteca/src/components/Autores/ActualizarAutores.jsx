import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ActualizarAutores() {
    const location = useLocation();
    const navigate = useNavigate();
    const autor = location.state;

    const [nombre, setNombre] = useState(autor ? autor.nombre : "");
    const [nacionalidad, setNacionalidad] = useState(autor ? autor.nacionalidad : "");
    const [fechaNacimiento, setFechaNacimiento] = useState(autor ? String(autor.fechaNacimiento).substring(0, 10) : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:8000/api/autores/actualizar/" + autor.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                nacionalidad: nacionalidad,
                fechaNacimiento: fechaNacimiento
            })
        });

        let datos = await respuesta.json();
        alert(datos.mensaje);
        navigate("/autores");
    }

    if (!autor) {
        return <div>No se seleccionó ningún autor.</div>;
    }

    return (
        <div>
            <h2>Actualizar Autor</h2>
            <input type="text" value={autor.id} disabled />
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Nacionalidad" value={nacionalidad} onChange={(e) => setNacionalidad(e.target.value)} />
            <input type="text" placeholder="Fecha de nacimiento (AAAA-MM-DD)" value={fechaNacimiento} onChange={(e) => setFechaNacimiento(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/autores")}>Regresar</button>
        </div>
    );
}

export default ActualizarAutores;