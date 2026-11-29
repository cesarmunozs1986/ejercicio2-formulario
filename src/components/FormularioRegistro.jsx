import { Component } from "react";
import SimpleReactValidator from "simple-react-validator";
import regiones from "../data/regiones";

const CAMPOS_INICIALES = {
  nombre: "",
  correo: "",
  telefono: "",
  edad: "",
  region: "",
  mensaje: "",
  terminos: false
};

// Formulario de registro con validaciones
class FormularioRegistro extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ...CAMPOS_INICIALES,
      enviando: false,
      exito: "",
      error: ""
    };

    // Validador con mensajes en espanol y reglas propias
    this.validator = new SimpleReactValidator({
      autoForceUpdate: this,
      element: (mensaje) => <span className="error">{mensaje}</span>,
      messages: {
        required: "Este campo es obligatorio.",
        email: "Ingresa un correo electrónico válido.",
        integer: "Debe ser un número entero.",
        accepted: "Debes aceptar los términos y condiciones."
      },
      validators: {
        solo_letras: {
          message: "Solo se permiten letras y espacios.",
          rule: (val) => /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(val)
        },
        telefono_cl: {
          message: "Ingresa un celular válido, por ejemplo +56912345678.",
          rule: (val) => /^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/.test(val.trim())
        }
      }
    });
  }

  // Actualiza el campo que cambio
  manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    this.setState({ [name]: type === "checkbox" ? checked : value, exito: "" });
  };

  // Muestra el error del campo al salir de el
  manejarBlur = (e) => {
    this.validator.showMessageFor(e.target.name);
  };

  manejarSubmit = async (e) => {
    e.preventDefault();

    if (!this.validator.allValid()) {
      this.validator.showMessages();
      return;
    }

    const { nombre, correo, telefono, edad, region, mensaje } = this.state;
    this.setState({ enviando: true, exito: "", error: "" });

    try {
      // Envia los datos al padre para guardarlos en Firestore
      await this.props.onGuardar({
        nombre: nombre.trim(),
        correo: correo.trim().toLowerCase(),
        telefono: telefono.trim(),
        edad: Number(edad),
        region,
        mensaje: mensaje.trim()
      });

      this.validator.hideMessages();
      this.setState({
        ...CAMPOS_INICIALES,
        enviando: false,
        exito: "Registro guardado correctamente en Firestore."
      });
    } catch {
      this.setState({
        enviando: false,
        error: "No se pudo guardar el registro. Intenta nuevamente."
      });
    }
  };

  render() {
    const { nombre, correo, telefono, edad, region, mensaje, terminos } = this.state;
    const { enviando, exito, error } = this.state;

    return (
      <form className="formulario" onSubmit={this.manejarSubmit} noValidate>
        <h2>Formulario de registro</h2>

        <div className="campo">
          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={nombre}
            onChange={this.manejarCambio}
            onBlur={this.manejarBlur}
          />
          {this.validator.message("nombre", nombre, "required|solo_letras|min:3|max:50", {
            messages: {
              min: "El nombre debe tener al menos 3 caracteres.",
              max: "El nombre no puede superar los 50 caracteres."
            }
          })}
        </div>

        <div className="campo">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            name="correo"
            type="email"
            value={correo}
            onChange={this.manejarCambio}
            onBlur={this.manejarBlur}
          />
          {this.validator.message("correo", correo, "required|email")}
        </div>

        <div className="fila">
          <div className="campo">
            <label htmlFor="telefono">Celular</label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              placeholder="+56912345678"
              value={telefono}
              onChange={this.manejarCambio}
              onBlur={this.manejarBlur}
            />
            {this.validator.message("telefono", telefono, "required|telefono_cl")}
          </div>

          <div className="campo">
            <label htmlFor="edad">Edad</label>
            <input
              id="edad"
              name="edad"
              type="number"
              value={edad}
              onChange={this.manejarCambio}
              onBlur={this.manejarBlur}
            />
            {this.validator.message("edad", edad, "required|integer|min:18,num|max:99,num", {
              messages: {
                min: "Debes ser mayor de 18 años.",
                max: "Ingresa una edad válida."
              }
            })}
          </div>
        </div>

        <div className="campo">
          <label htmlFor="region">Región</label>
          <select
            id="region"
            name="region"
            value={region}
            onChange={this.manejarCambio}
            onBlur={this.manejarBlur}
          >
            <option value="">Selecciona una región</option>
            {regiones.map((nombreRegion) => (
              <option key={nombreRegion} value={nombreRegion}>
                {nombreRegion}
              </option>
            ))}
          </select>
          {this.validator.message("region", region, "required", {
            messages: { required: "Selecciona una región." }
          })}
        </div>

        <div className="campo">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows="4"
            value={mensaje}
            onChange={this.manejarCambio}
            onBlur={this.manejarBlur}
          />
          <small className="contador">{mensaje.length}/300</small>
          {this.validator.message("mensaje", mensaje, "required|min:10|max:300", {
            messages: {
              min: "El mensaje debe tener al menos 10 caracteres.",
              max: "El mensaje no puede superar los 300 caracteres."
            }
          })}
        </div>

        <div className="campo campo-check">
          <label>
            <input
              name="terminos"
              type="checkbox"
              checked={terminos}
              onChange={this.manejarCambio}
            />
            Acepto los términos y condiciones
          </label>
          {this.validator.message("terminos", terminos, "accepted")}
        </div>

        <button type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : "Enviar registro"}
        </button>

        {exito && <p className="alerta exito">{exito}</p>}
        {error && <p className="alerta fallo">{error}</p>}
      </form>
    );
  }
}

export default FormularioRegistro;
