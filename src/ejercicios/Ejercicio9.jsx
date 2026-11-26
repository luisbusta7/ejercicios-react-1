import { useState, useEffect } from "react";

const Ejercicio9 = () => {
    const [texto, setTexto] = useState("");

    // Al empezar, leemos las tareas guardadas en localStorage (o una lista vacía).
    const [tareas, setTareas] = useState(
        () => JSON.parse(localStorage.getItem("tareas")) || [],
    );

    // Cada vez que cambian las tareas, las guardamos en localStorage.
    useEffect(() => {
        localStorage.setItem("tareas", JSON.stringify(tareas));
    }, [tareas]);

    const agregarTarea = () => {
        if (texto.trim() === "") {
            return;
        }

        const nuevaTarea = {
            id: crypto.randomUUID(),
            texto: texto,
            completada: false,
        };

        setTareas([...tareas, nuevaTarea]);
        setTexto("");
    };

    const cambiarCompletada = (id) => {
        // Cambiamos solo la tarea con ese id y dejamos las demás igual.
        setTareas(
            tareas.map((tarea) =>
                tarea.id === id
                    ? { ...tarea, completada: !tarea.completada }
                    : tarea,
            ),
        );
    };

    const limpiarCompletadas = () => {
        setTareas(tareas.filter((tarea) => tarea.completada === false));
    };

    return (
        <div className="pagina">
            <main>
                <h1>Lista de tareas</h1>

                <input
                    type="text"
                    value={texto}
                    onChange={(evento) => setTexto(evento.target.value)}
                    placeholder="Escribe una tarea"
                />
                <button onClick={agregarTarea}>Agregar tarea</button>

                <ul id="lista">
                    {tareas.map((tarea) => (
                        <li key={tarea.id}>
                            <input
                                type="checkbox"
                                checked={tarea.completada}
                                onChange={() => cambiarCompletada(tarea.id)}
                            />
                            <span>{tarea.texto}</span>
                        </li>
                    ))}
                </ul>

                <button onClick={limpiarCompletadas}>
                    Limpiar tareas completadas
                </button>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio9;
