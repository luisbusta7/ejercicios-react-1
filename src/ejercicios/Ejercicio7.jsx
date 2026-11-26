import { useState } from "react";

const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numeros = "0123456789";
const especiales = "!@#$%&*?";
const caracteres = letras + numeros + especiales;

// Devuelve un carácter al azar del grupo indicado.
const caracterAleatorio = (grupo) => {
    const posicion = Math.floor(Math.random() * grupo.length);
    return grupo[posicion];
};

const Ejercicio7 = () => {
    const [longitud, setLongitud] = useState("");
    const [resultado, setResultado] = useState("");

    const generarContrasena = () => {
        const cantidad = Number(longitud);

        if (longitud === "" || cantidad < 4) {
            setResultado("Error: la longitud debe ser mayor o igual a 4.");
            return;
        }

        // Aseguramos al menos una letra, un número y un carácter especial.
        const contrasena = [
            caracterAleatorio(letras),
            caracterAleatorio(numeros),
            caracterAleatorio(especiales),
        ];

        // Rellenamos el resto con caracteres de cualquier tipo.
        for (let i = contrasena.length; i < cantidad; i++) {
            contrasena.push(caracterAleatorio(caracteres));
        }

        // Mezclamos para que los caracteres obligatorios no queden siempre al principio.
        contrasena.sort(() => Math.random() - 0.5);

        setResultado(`Contraseña: ${contrasena.join("")}`);
    };

    return (
        <div className="pagina">
            <main>
                <h1>Generador de contraseñas</h1>

                <input
                    type="number"
                    min="4"
                    value={longitud}
                    onChange={(evento) => setLongitud(evento.target.value)}
                    placeholder="Longitud"
                />
                <button onClick={generarContrasena}>Generar contraseña</button>

                <p id="resultado">{resultado}</p>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio7;
