import { useState } from "react";

const Ejercicio2 = () => {
    // "contador" guarda el número de clics y comienza con el valor 0.
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        // Sumamos uno al contador cada vez que se ejecuta esta función.
        setContador(contador + 1);
    }
    return (
        <div className="pagina">
            <main>
                <h1>Contador de clics</h1>
                {/* Al pulsar el botón se ejecuta la función incrementar. */}
                <button onClick={incrementar}>Contar Clics</button>
                {/* Mostramos en pantalla el valor actual del contador. */}
                <p>Clics: {contador}</p>
                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main> 
        </div>
    );
}

export default Ejercicio2;
