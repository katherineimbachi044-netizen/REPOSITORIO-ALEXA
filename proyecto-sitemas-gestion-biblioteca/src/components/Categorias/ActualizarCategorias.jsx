
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function ActualizarCategorias() {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const categoria = location.state;

    const [nombre, setNombre] = useState(categoria ? categoria.nombre : "");
    const [descripcion, setDescripcion] = useState(categoria ? categoria.descripcion : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:8000/api/categorias/actualizar/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                descripcion: descripcion
            })
        });

        let datos = await respuesta.json();
        navigate("/categorias");
    }

    if (!categoria) {
        return <div>No se seleccionó ninguna categoría.</div>;
    }

    return (
        <div>
            <h2>Actualizar Categoría</h2>
            <input type="text" value={id} disabled />
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/categorias")}>Regresar</button>
        </div>
    );
}

export default ActualizarCategorias;
