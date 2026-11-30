import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function ActualizarLibros() {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const libro = location.state;

    const [titulo, setTitulo] = useState(libro ? libro.titulo : "");
    const [isbn, setIsbn] = useState(libro ? libro.isbn : "");
    const [anio_publicavcion, setAnio] = useState(libro ? libro.anio_publicavcion : "");
    const [cantidad, setCantidad] = useState(libro ? libro.cantidad : "");
    const [autor_id, setAutor] = useState(libro ? libro.autor_id : "");
    const [categoria_id, setCategoria] = useState(libro ? libro.categoria_id : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:8000/api/libros/actualizar/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                titulo: titulo,
                isbn: isbn,
                anio_publicavcion: anio_publicavcion,
                cantidad: cantidad,
                autor_id: autor_id,
                categoria_id: categoria_id
            })
        });

        let datos = await respuesta.json();
        navigate("/libros");
    }

    if (!libro) {
        return <div>No se seleccionó ningún libro.</div>;
    }

    return (
        <div>
            <h2>Actualizar Libro</h2>
            <input type="text" value={id} disabled />
            <input type="text" placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            <input type="text" placeholder="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
            <input type="text" placeholder="Año de publicación" value={anio_publicavcion} onChange={(e) => setAnio(e.target.value)} />
            <input type="text" placeholder="Cantidad" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <input type="text" placeholder="ID del autor" value={autor_id} onChange={(e) => setAutor(e.target.value)} />
            <input type="text" placeholder="ID de la categoría" value={categoria_id} onChange={(e) => setCategoria(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/libros")}>Regresar</button>
        </div>
    );
}

export default ActualizarLibros;
