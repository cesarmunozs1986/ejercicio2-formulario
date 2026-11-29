import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";

// Coleccion donde se guardan los formularios
const registrosRef = collection(db, "registros");

// Guarda un registro nuevo en Firestore
export const guardarRegistro = (datos) =>
  addDoc(registrosRef, {
    ...datos,
    creado: Date.now(),
    fechaServidor: serverTimestamp()
  });

// Escucha los ultimos 10 registros en tiempo real
export const escucharRegistros = (onDatos, onError) => {
  const q = query(registrosRef, orderBy("creado", "desc"), limit(10));
  return onSnapshot(
    q,
    (snapshot) => {
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      onDatos(lista);
    },
    onError
  );
};
