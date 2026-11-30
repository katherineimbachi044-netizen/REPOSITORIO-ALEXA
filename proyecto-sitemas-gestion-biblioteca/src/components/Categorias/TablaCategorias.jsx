
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaCategorias() {
    const [categorias, setCategorias] = useState([]);
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let respuesta = await fetch("http://localhost:8000/api/categorias/listar");
        let datos = await respuesta.json();
        setCategorias(datos);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let respuesta = await fetch("http://localhost:8000/api/categorias/registrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                descripcion: descripcion
            })
        });

        let datos = await respuesta.json();
        setNombre("");
        setDescripcion("");
        consultar();
    }

    async function eliminar(id) {
        await fetch("http://localhost:8000/api/categorias/eliminar/" + id, {
            method: "DELETE"
        });
        consultar();
    }

    function editar(categoria) {
        navigate("/actualizar-categorias/actualizar/" + categoria.id, { state: categoria });
    }

    return (
        <div>
            <h2>Registrar Categorías</h2>
            <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <input type="text" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Categorías</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {categorias.map((categoria) => (
                        <tr key={categoria.id}>
                            <td>{categoria.id}</td>
                            <td>{categoria.nombre}</td>
                            <td>{categoria.descripcion}</td>
                            <td>
                                <button onClick={() => editar(categoria)}>Editar</button>
                                <button onClick={() => eliminar(categoria.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaCategorias;
