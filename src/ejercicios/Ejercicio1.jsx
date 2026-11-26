import { useState } from "react";


const generarColor = () => {
  // Generamos un número aleatorio entre 0 y 255 para cada componente del color.
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  // Devolvemos el color en un formato que CSS puede interpretar.
  return `rgb(${red}, ${green}, ${blue})`;
}

const Ejercicio1 = () => {
  // "color" guarda el fondo actual y "setColor" permite actualizarlo.
  const [color, setColor] = useState("#d7d9d6");

  const cambiarColor = () => {
    // Creamos un color nuevo y React vuelve a mostrar el componente con ese fondo.
    setColor(generarColor());
  };

  return (
      // Aplicamos como fondo el color que está guardado en el estado.
      <div
        className="pagina"
        style={{ backgroundColor: color }}>
        <main>
          <h1>Cambiador de color de fondo</h1>

          <p>Pulsa el botón para cambiar el color de fondo de forma aleatoria.</p>

          {/* Al pulsar el botón se ejecuta la función cambiarColor. */}
          <button onClick={cambiarColor}>Cambiar color</button>
          <p>
            <a href="./">Volver al índice</a>
          </p>
        </main>
      </div>
    );
  }

export default Ejercicio1;
