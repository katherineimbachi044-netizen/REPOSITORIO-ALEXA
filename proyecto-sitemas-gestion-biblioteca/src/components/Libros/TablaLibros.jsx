import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaLibros() {
    const [libros, setLibros] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [isbn, setIsbn] = useState("");
    const [anio_publicavcion, setAnio] = useState("");
    const [cantidad, setCantidad] = useState("");
    const [autor_id, setAutor] = useState("");
    const [categoria_id, setCategoria] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let respuesta = await fetch("http://localhost:8000/api/libros/listar");
        let datos = await respuesta.json();
        setLibros(datos);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let respuesta = await fetch("http://localhost:8000/api/libros/registrar", {
            method: "POST",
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
        setTitulo("");
        setIsbn("");
        setAnio("");
        setCantidad("");
        setAutor("");
        setCategoria("");
        consultar();
    }

    async function eliminar(id) {
        await fetch("http://localhost:8000/api/libros/eliminar/" + id, {
            method: "DELETE"
        });
        consultar();
    }

    function editar(libro) {
        navigate("/actualizar-libros/actualizar/" + libro.id, { state: libro });
    }

    return (
        <div>
            <h2>Registrar Libros</h2>
            <input type="text" placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            <input type="text" placeholder="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
            <input type="text" placeholder="Año de publicación" value={anio_publicavcion} onChange={(e) => setAnio(e.target.value)} />
            <input type="text" placeholder="Cantidad" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <input type="text" placeholder="ID del autor" value={autor_id} onChange={(e) => setAutor(e.target.value)} />
            <input type="text" placeholder="ID de la categoría" value={categoria_id} onChange={(e) => setCategoria(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Libros</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Título</th>
                        <th>ISBN</th>
                        <th>Año</th>
                        <th>Cantidad</th>
                        <th>Autor</th>
                        <th>Categoría</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {libros.map((libro) => (
                        <tr key={libro.id}>
                            <td>{libro.id}</td>
                            <td>{libro.titulo}</td>
                            <td>{libro.isbn}</td>
                            <td>{libro.anio_publicavcion}</td>
                            <td>{libro.cantidad}</td>
                            <td>{libro.autor}</td>
                            <td>{libro.categoria}</td>
                            <td>
                                <button onClick={() => editar(libro)}>Editar</button>
                                <button onClick={() => eliminar(libro.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaLibros;
