import { useState } from "react";

const Ejercicio8 = () => {
    const [texto, setTexto] = useState("");

    // Estos valores se calculan a partir del texto, no hace falta guardarlos en el estado.
    const textoSinEspacios = texto.replace(/\s/g, "");
    let cantidadPalabras = 0;

    if (texto.trim() !== "") {
        cantidadPalabras = texto.trim().split(/\s+/).length;
    }

    return (
        <div className="pagina">
            <main>
                <h1>Contador de palabras y caracteres</h1>

                <textarea
                    rows="6"
                    cols="50"
                    value={texto}
                    onChange={(evento) => setTexto(evento.target.value)}
                    placeholder="Escribe un párrafo"
                />

                <p>Palabras: {cantidadPalabras}</p>
                <p>Caracteres: {textoSinEspacios.length}</p>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio8;
