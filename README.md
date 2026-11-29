# Ejercicio 2: Formulario con validaciones y Firestore

Aplicación web desarrollada con React para la asignatura Programación de Componentes. Consiste en un formulario de registro de clientes que valida los datos con `simple-react-validator` y los guarda en Firebase Firestore Database. Además, muestra en tiempo real los últimos registros guardados.

## Tecnologías

- React 19
- Vite 7
- simple-react-validator
- Firebase (Firestore Database)
- JavaScript (ES6+) y CSS

## Requisitos

- Node.js 20 o superior
- npm
- Un proyecto en Firebase con Firestore habilitado

## Configuración de Firebase

1. Crear un proyecto en https://console.firebase.google.com.
2. Registrar una aplicación web (ícono `</>`) y copiar el objeto `firebaseConfig`.
3. Pegar esos valores en `src/firebase.js`.
4. Crear la base de datos en Firestore (edición Standard, ID `(default)`).
5. En la pestaña Reglas de Firestore, publicar las siguientes reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /registros/{id} {
      allow read: if true;
      allow create: if request.resource.data.nombre is string
                    && request.resource.data.correo is string
                    && request.resource.data.edad >= 18;
      allow update, delete: if false;
    }
  }
}
```

Con estas reglas cualquier visitante puede leer y crear registros, pero nadie puede modificarlos ni eliminarlos desde la aplicación.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Luego abrir en el navegador la dirección que indica la terminal (por defecto http://localhost:5173).

Para generar la versión de producción:

```bash
npm run build
```

Los archivos finales quedan en la carpeta `dist`.

## Estructura del proyecto

```
ejercicio2-formulario
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── main.jsx                      Punto de entrada
    ├── App.jsx                       Componente principal
    ├── App.css                       Estilos de la aplicación
    ├── index.css                     Estilos globales
    ├── firebase.js                   Conexión con Firebase
    ├── data
    │   └── regiones.js               Regiones de Chile para el select
    ├── services
    │   └── registrosService.js       Guardar y leer registros en Firestore
    └── components
        ├── FormularioRegistro.jsx    Formulario con validaciones
        └── ListaRegistros.jsx        Últimos registros guardados
```

## Requerimientos implementados

| Requerimiento | Implementación |
|---|---|
| Crear un formulario con React | `FormularioRegistro.jsx`, componente de clase con formulario controlado: cada campo está ligado al `state` y se actualiza con `this.setState` |
| Configurar react-simple-validator | Se instancia `SimpleReactValidator` en el constructor, con mensajes en español y reglas propias |
| Conectar la aplicación a Firebase | `firebase.js` inicializa la app con `initializeApp` y exporta Firestore con `getFirestore` |
| Guardar los datos en Firestore | `registrosService.js` usa `addDoc` para guardar cada formulario en la colección `registros` |

## Validaciones del formulario

| Campo | Reglas | Descripción |
|---|---|---|
| Nombre completo | `required`, `solo_letras`, `min:3`, `max:50` | Obligatorio, solo letras (incluye tildes y ñ), entre 3 y 50 caracteres |
| Correo electrónico | `required`, `email` | Obligatorio y con formato de correo válido |
| Celular | `required`, `telefono_cl` | Obligatorio, formato de celular chileno (+56912345678) |
| Edad | `required`, `integer`, `min:18,num`, `max:99,num` | Número entero entre 18 y 99 |
| Región | `required` | Debe seleccionarse una región |
| Mensaje | `required`, `min:10`, `max:300` | Entre 10 y 300 caracteres |
| Términos y condiciones | `accepted` | La casilla debe estar marcada |

Las reglas `solo_letras` y `telefono_cl` son validadores personalizados definidos en la opción `validators` del constructor. Los errores de cada campo se muestran al salir del campo (`showMessageFor`) o al intentar enviar el formulario (`showMessages`).

## Funcionamiento

1. Al cargar la página se conecta a Firestore y se muestran los últimos 10 registros guardados.
2. Si se intenta enviar el formulario vacío o con datos incorrectos, se muestran los mensajes de error bajo cada campo y no se guarda nada.
3. Cuando todos los datos son válidos, el formulario envía la información al componente padre, que la guarda en Firestore con `addDoc`.
4. Se muestra un mensaje de confirmación, el formulario se limpia y el nuevo registro aparece en la lista sin recargar la página, gracias a `onSnapshot`.

## Estructura del documento en Firestore

Cada registro se guarda en la colección `registros` con los siguientes campos:

| Campo | Tipo |
|---|---|
| nombre | string |
| correo | string |
| telefono | string |
| edad | number |
| region | string |
| mensaje | string |
| creado | number (fecha en milisegundos) |
| fechaServidor | timestamp |
