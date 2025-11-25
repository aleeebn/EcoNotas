// Importar funciones desde Firebase v9+
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

// Configuración real de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCOaOW_xkDCFOADdbPgNZpocY2YtR4sPv0",
  authDomain: "econotas-c51ce.firebaseapp.com",
  projectId: "econotas-c51ce",
  storageBucket: "econotas-c51ce.firebasestorage.app",
  messagingSenderId: "936237006058",
  appId: "1:936237006058:web:d8014679984a3a9eb8ab93",
  measurementId: "G-KB5NDS8HFZ"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Iniciar sesión
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => alert("Sesión iniciada"))
    .catch(err => alert("Error: " + err.message));
};

// Guardar nota
window.guardarNota = function () {
  const nota = document.getElementById("nota").value;
  const user = auth.currentUser;

  if (user) {
    addDoc(collection(db, "notas"), {
      uid: user.uid,
      texto: nota,
      fecha: new Date()
    }).then(() => alert("Nota guardada"))
      .catch(err => alert("Error al guardar: " + err.message));
  } else {
    alert("Inicia sesión primero");
  }
};