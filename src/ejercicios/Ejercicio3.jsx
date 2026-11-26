import { useState } from "react";

const Ejercicio3 = () => {
    // Guardamos por separado el texto del campo y los elementos de la lista.
    const [texto, setTexto] = useState("");
    const [elementos, setElementos] = useState([]);

    const cambiarTexto = (evento) => {
        // Actualizamos el estado con lo que escribe el usuario.
        setTexto(evento.target.value);
    };

    const agregarElemento = (evento) => {
        // Evitamos que el formulario recargue la página al enviarse.
        evento.preventDefault();

        const textoLimpio = texto.trim();

        // No añadimos el elemento si el usuario solo ha escrito espacios.
        if (textoLimpio === "") {
        return;
        }

        // Cada elemento necesita un identificador único para poder gestionarlo.
        const nuevoElemento = {
        id: crypto.randomUUID(),
        texto: textoLimpio,
        };

        // Conservamos los elementos anteriores y añadimos el nuevo al final.
        setElementos((elementosAnteriores) => [
        ...elementosAnteriores,
        nuevoElemento,
        ]);
        // Vaciamos el campo después de agregar el elemento.
        setTexto("");
    }

    const eliminarElemento = (id) => {
        // Creamos una lista nueva sin el elemento cuyo id queremos eliminar.
        setElementos((elementosAnteriores) =>
        elementosAnteriores.filter((elemento) => elemento.id !== id),
        );
    }

    return (
        <div className="pagina">
        <main>
            <h1>Lista dinámica</h1>

            {/* Al enviar el formulario se ejecuta la función agregarElemento. */}
            <form onSubmit={agregarElemento}>
            <input
                type="text"
                value={texto}
                onChange={cambiarTexto}
                placeholder="Escribe un elemento"
            />
            <button type="submit">Agregar</button>
            </form>

            <ul id="lista">
            {/* Convertimos cada elemento del estado en un elemento <li>. */}
            {elementos.map((elemento) => (
                <li key={elemento.id}>{elemento.texto}<button type="button" onClick={() => eliminarElemento(elemento.id)}>
                    Eliminar
                </button>
                </li>
            ))}
            </ul>

            <p>
            <a href="./">Volver al índice</a>
            </p>
        </main>
        </div>
    );
    };

export default Ejercicio3;
