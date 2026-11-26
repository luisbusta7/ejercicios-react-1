import { useState } from "react";

const animales = ["Perro", "Gato", "Pez", "Vaca", "Oveja", "Caballo"];

const Ejercicio4 = () => {
    // Guardamos lo que el usuario escribe en el buscador.
    const [busqueda, setBusqueda] = useState("");

    const cambiarBusqueda = (evento) => {
        setBusqueda(evento.target.value);
    };

    // Creamos una lista nueva solo con los animales que contienen la palabra buscada.
    const palabraBuscada = busqueda.toLowerCase().trim();
    const animalesFiltrados = animales.filter((animal) =>
        animal.toLowerCase().includes(palabraBuscada),
    );

    return (
        <div className="pagina">
            <main>
                <h1>Filtro de búsqueda</h1>

                <input
                    type="text"
                    value={busqueda}
                    onChange={cambiarBusqueda}
                    placeholder="Buscar animal"
                />

                <ul id="lista">
                    {/* Solo mostramos los animales que pasan el filtro. */}
                    {animalesFiltrados.map((animal) => (
                        <li key={animal}>{animal}</li>
                    ))}
                </ul>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio4;
