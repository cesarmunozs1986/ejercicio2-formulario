import { useEffect, useState } from "react";
import FormularioRegistro from "./components/FormularioRegistro";
import ListaRegistros from "./components/ListaRegistros";
import { guardarRegistro, escucharRegistros } from "./services/registrosService";
import "./App.css";

function App() {
  const [registros, setRegistros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Escucha la coleccion de Firestore al cargar la pagina
  useEffect(() => {
    const desuscribir = escucharRegistros(
      (lista) => {
        setRegistros(lista);
        setCargando(false);
      },
      () => {
        setError("No se pudieron cargar los registros.");
        setCargando(false);
      }
    );
    return () => desuscribir();
  }, []);

  return (
    <div className="app">
      <header className="encabezado">
        <h1>Registro de Clientes</h1>
        <p>Ejercicio 2: formulario con validaciones y Firestore Database</p>
      </header>

      <main className="contenido">
        <FormularioRegistro onGuardar={guardarRegistro} />
        <ListaRegistros registros={registros} cargando={cargando} error={error} />
      </main>
    </div>
  );
}

export default App;
