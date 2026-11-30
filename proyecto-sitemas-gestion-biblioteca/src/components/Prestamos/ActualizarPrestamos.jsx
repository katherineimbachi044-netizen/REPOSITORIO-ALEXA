
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function ActualizarPrestamos() {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const prestamo = location.state;

    const [usuario_id, setUsuario] = useState(prestamo ? prestamo.usuario_id : "");
    const [libro_id, setLibro] = useState(prestamo ? prestamo.libro_id : "");
    const [fecha_prestamo, setFechaPrestamo] = useState(prestamo ? prestamo.fecha_prestamo : "");
    const [fecha_devolucion, setFechaDevolucion] = useState(prestamo ? prestamo.fecha_devolucion : "");
    const [estado, setEstado] = useState(prestamo ? prestamo.estado : "");

    async function actualizar() {
        let respuesta = await fetch("http://localhost:8000/api/prestamos/actualizar/" + id, {
            method: "PUT",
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

        navigate("/prestamos");
    }

    if (!prestamo) {
        return <div>No se seleccionó ningún préstamo.</div>;
    }

    return (
        <div>
            <h2>Actualizar Préstamo</h2>
            <input type="text" value={id} disabled />
            <input type="text" placeholder="ID del usuario" value={usuario_id} onChange={(e) => setUsuario(e.target.value)} />
            <input type="text" placeholder="ID del libro" value={libro_id} onChange={(e) => setLibro(e.target.value)} />
            <input type="text" placeholder="Fecha del préstamo" value={fecha_prestamo} onChange={(e) => setFechaPrestamo(e.target.value)} />
            <input type="text" placeholder="Fecha de devolución" value={fecha_devolucion} onChange={(e) => setFechaDevolucion(e.target.value)} />
            <input type="text" placeholder="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} />
            <button onClick={actualizar}>Actualizar</button>
            <button onClick={() => navigate("/prestamos")}>Regresar</button>
        </div>
    );
}

export default ActualizarPrestamos;
