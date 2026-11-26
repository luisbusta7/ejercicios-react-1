import { useState } from "react";

const Ejercicio5 = () => {

    const [numero1, setNumero1] = useState("");
    const [numero2, setNumero2] = useState("");
    const [resultado, setResultado] = useState("Resultado:");

    const calcular = (operacion) => {
        if (numero1 === "" || numero2 === "") {
            setResultado("Error: completa los dos campos.");
            return;
        }

        const primero = Number(numero1);
        const segundo = Number(numero2);
        let total = 0;

        switch (operacion) {
            case "sumar":
                total = primero + segundo;
                break;

            case "restar":
                total = primero - segundo;
                break;

            case "multiplicar":
                total = primero * segundo;
                break;

            case "dividir":
                if (segundo === 0) {
                    setResultado("Error: no se puede dividir entre cero.");
                    return;
                }
                total = primero / segundo;
                break;
        }

        setResultado(`Resultado: ${total}`);
    };

    return (
        <div className="pagina">
            <main>
                <h1>Calculadora sencilla</h1>

                <input
                    type="number"
                    value={numero1}
                    onChange={(evento) => setNumero1(evento.target.value)}
                    placeholder="Primer número"
                />
                <input
                    type="number"
                    value={numero2}
                    onChange={(evento) => setNumero2(evento.target.value)}
                    placeholder="Segundo número"
                />

                <p>
                    <button onClick={() => calcular("sumar")}>Sumar</button>
                    <button onClick={() => calcular("restar")}>Restar</button>
                    <button onClick={() => calcular("multiplicar")}>Multiplicar</button>
                    <button onClick={() => calcular("dividir")}>Dividir</button>
                </p>

                <p id="resultado">{resultado}</p>

                <p>
                    <a href="./">Volver al índice</a>
                </p>
            </main>
        </div>
    );
};

export default Ejercicio5;
