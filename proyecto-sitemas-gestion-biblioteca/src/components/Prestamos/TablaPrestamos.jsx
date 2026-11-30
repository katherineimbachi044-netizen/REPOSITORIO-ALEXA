import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TablaPrestamos() {
    const [prestamos, setPrestamos] = useState([]);
    const [usuario_id, setUsuario] = useState("");
    const [libro_id, setLibro] = useState("");
    const [fecha_prestamo, setFechaPrestamo] = useState("");
    const [fecha_devolucion, setFechaDevolucion] = useState("");
    const [estado, setEstado] = useState("");
    const navigate = useNavigate();

    async function consultar() {
        let respuesta = await fetch("http://localhost:8000/api/prestamos/listar");
        let datos = await respuesta.json();
        setPrestamos(datos);
    }

    useEffect(() => {
        consultar();
    }, []);

    async function registrar() {
        let respuesta = await fetch("http://localhost:8000/api/prestamos/registrar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usuario_id: usuario_id,
                libro_id: libro_id,
                fecha_prestamo: fecha_prestamo,
                fecha_devolucion: fecha_devolucion,
                estado: estado
            })
        });

        setUsuario("");
        setLibro("");
        setFechaPrestamo("");
        setFechaDevolucion("");
        setEstado("");
        consultar();
    }

    async function eliminar(id) {
        await fetch("http://localhost:8000/api/prestamos/eliminar/" + id, {
            method: "DELETE"
        });
        consultar();
    }

    function editar(prestamo) {
        navigate("/actualizar-prestamos/actualizar/" + prestamo.id, { state: prestamo });
    }

    return (
        <div>
            <h2>Registrar Préstamos</h2>
            <input type="text" placeholder="ID del usuario" value={usuario_id} onChange={(e) => setUsuario(e.target.value)} />
            <input type="text" placeholder="ID del libro" value={libro_id} onChange={(e) => setLibro(e.target.value)} />
            <input type="text" placeholder="Fecha del préstamo" value={fecha_prestamo} onChange={(e) => setFechaPrestamo(e.target.value)} />
            <input type="text" placeholder="Fecha de devolución" value={fecha_devolucion} onChange={(e) => setFechaDevolucion(e.target.value)} />
            <input type="text" placeholder="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} />
            <button onClick={registrar}>Registrar</button>

            <h2>Lista de Préstamos</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Usuario</th>
                        <th>Libro</th>
                        <th>Fecha préstamo</th>
                        <th>Fecha devolución</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {prestamos.map((prestamo) => (
                        <tr key={prestamo.id}>
                            <td>{prestamo.id}</td>
                            <td>{prestamo.usuario_id}</td>
                            <td>{prestamo.libro_id}</td>
                            <td>{prestamo.fecha_prestamo}</td>
                            <td>{prestamo.fecha_devolucion}</td>
                            <td>{prestamo.estado}</td>
                            <td>
                                <button onClick={() => editar(prestamo)}>Editar</button>
                                <button onClick={() => eliminar(prestamo.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default TablaPrestamos;
