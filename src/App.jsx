import Ejercicio1 from "./ejercicios/Ejercicio1.jsx";
import Ejercicio2 from "./ejercicios/Ejercicio2.jsx";
import Ejercicio3 from "./ejercicios/Ejercicio3.jsx";
import Ejercicio4 from "./ejercicios/Ejercicio4.jsx";
import Ejercicio5 from "./ejercicios/Ejercicio5.jsx";
import Ejercicio6 from "./ejercicios/Ejercicio6.jsx";
import Ejercicio7 from "./ejercicios/Ejercicio7.jsx";
import Ejercicio8 from "./ejercicios/Ejercicio8.jsx";
import Ejercicio9 from "./ejercicios/Ejercicio9.jsx";

function App() {
  const parametros = new URLSearchParams(window.location.search);
  const ejercicio = parametros.get("ejercicio");

  const ejercicios = {
    1: Ejercicio1,
    2: Ejercicio2,
    3: Ejercicio3,
    4: Ejercicio4,
    5: Ejercicio5,
    6: Ejercicio6,
    7: Ejercicio7,
    8: Ejercicio8,
    9: Ejercicio9,
  };

  const Componente = ejercicios[ejercicio];

  if (Componente) {
    return <Componente />;
  }

  return (
    <>
      <main>
        <h1>Resolución de ejercicios de React 1</h1>
        <p>Índice de ejercicios</p>

        <h2>Ejercicios</h2>
        <nav>
          <ul>
            <li>
              <a href="./?ejercicio=1">
                Ejercicio 1: Cambiador de color de fondo
              </a>
            </li>
            <li>
              <a href="./?ejercicio=2">
                Ejercicio 2: Contador de clics
              </a>
            </li>
            <li>
              <a href="./?ejercicio=3">Ejercicio 3: Lista dinámica</a>
            </li>
            <li>
              <a href="./?ejercicio=4">Ejercicio 4: Filtro de búsqueda</a>
            </li>
            <li>
              <a href="./?ejercicio=5">Ejercicio 5: Calculadora sencilla</a>
            </li>
            <li>
              <a href="./?ejercicio=6">Ejercicio 6: Temporizador</a>
            </li>
            <li>
              <a href="./?ejercicio=7">Ejercicio 7: Generador de contraseñas</a>
            </li>
            <li>
              <a href="./?ejercicio=8">
                Ejercicio 8: Contador de palabras y caracteres
              </a>
            </li>
            <li>
              <a href="./?ejercicio=9">Ejercicio 9: Lista de tareas</a>
            </li>
          </ul>
        </nav>
      </main>

      <footer>
        <p>Hecho por Luis Bustamante · 2026</p>
      </footer>
    </>
  );
}

export default App;
