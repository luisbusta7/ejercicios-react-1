import { useState, useEffect } from "react";

const Ejercicio6 = () => {
    // "segundos" cuenta el tiempo y "activo" indica si el temporizador está en marcha.
    const [segundos, setSegundos] = useState(0);
    const [activo, setActivo] = useState(false);

    // Este efecto se ejecuta cada vez que "activo" cambia.
    useEffect(() => {
        if (!activo) {
            return;
        }

        const intervalo = setInterval(() => {
            setSegundos((segundosAnteriores) => segundosAnteriores + 1);
        }, 1000);

        // Al pausar (o salir de la página) paramos el intervalo.
        return () => clearInterval(intervalo);
    }, [activo]);

    const reiniciar = () => {
        setActivo(false);
        setSegundos(0);
    };

    // Calculamos horas, minutos y segundos para mostrarlos con dos dígitos.
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;

    const tiempo =
        String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundosRestantes).padStart(2, "0");

    return (
        <div className="pagina">
            <main>
                <h1>Temporizador</h1>

                <p id="tiempo">{tiempo}</p>

                <button onClick={() => setActivo(true)}>Iniciar</button>
                <button onClick={() => setActivo(false)}>Pausar</button>
                <button onClick={reiniciar}>Reiniciar</button>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio6;
