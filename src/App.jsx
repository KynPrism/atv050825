import { useState } from "react";

export function App() {
  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(null);

  function somar(e) {
    e.preventDefault();
    setResultado(Number(numero1) + Number(numero2));
  }

  return (
    <div>
      <h1>Somar Dois Números</h1>
      <form onSubmit={somar}>
        <input
          type="number"
          value={numero1}
          onChange={(e) => setNumero1(e.target.value)}
        />
        <input
          type="number"
          value={numero2}
          onChange={(e) => setNumero2(e.target.value)}
        />

        <button type="submit">Somar</button>
      </form>

      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}
