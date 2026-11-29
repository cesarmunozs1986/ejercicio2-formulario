// Formatea la fecha de creacion
const formatearFecha = (ms) =>
  new Date(ms).toLocaleString("es-CL", { dateStyle: "short", timeStyle: "short" });

// Muestra los ultimos registros guardados en Firestore
function ListaRegistros({ registros, cargando, error }) {
  return (
    <section className="registros">
      <h2>Últimos registros</h2>

      {cargando ? (
        <p className="vacio">Cargando registros...</p>
      ) : error ? (
        <p className="alerta fallo">{error}</p>
      ) : registros.length === 0 ? (
        <p className="vacio">Aún no hay registros guardados.</p>
      ) : (
        <ul className="lista-registros">
          {registros.map((registro) => (
            <li key={registro.id}>
              <strong>{registro.nombre}</strong>
              <span>{registro.correo}</span>
              <span>
                {registro.region} - {registro.edad} años
              </span>
              <small>{formatearFecha(registro.creado)}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaRegistros;
