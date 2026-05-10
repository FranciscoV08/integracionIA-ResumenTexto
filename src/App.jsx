import { useState } from "react";
import { mainIa } from "./config/iaConfig.js";

const App = () => {
  const [texto, setTexto] = useState("");
  const [resumen, setResumen] = useState("");
  const [loading, setLoading] = useState(false);

  const getResume = async () => {
    if (!texto.trim()) return;

    try {
      setLoading(true);
      const respuesta = await mainIa(texto);
      setResumen(respuesta);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen  text-white flex justify-center items-center p-5">
      <div className="w-full max-w-3xl bg-gray-800 rounded-xl p-6 shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          Resume tus textos académicos con IA
        </h1>

        {/* INPUT */}
        <div className="mb-4">
          <label className="block mb-2 text-lg">
            Pegá tu texto:
          </label>

          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribí o pegá un texto..."
            className="w-full h-48 p-4 rounded-lg bg-gray-700 resize-none outline-none"
          />
        </div>

        {/* BOTON */}
        <button
          onClick={getResume}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-semibold"
        >
          {loading ? "Generando resumen..." : "Resumir texto"}
        </button>

        {/* RESULTADO */}
        {resumen && (
          <div className="mt-6 bg-gray-700 p-5 rounded-lg">
            <h2 className="text-xl font-bold mb-3">
              Resumen:
            </h2>

            <p className="leading-relaxed text-gray-200">
              {resumen}
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;