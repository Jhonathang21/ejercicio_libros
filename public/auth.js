// URLs del backend
const LOGIN_URL = "https://ejercicio-libros.vercel.app/auth/login";
const REGISTER_URL = "https://ejercicio-libros.vercel.app/auth/register";

const form = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");
const btnToggle = document.getElementById("btn-toggle");
const tituloForm = document.getElementById("titulo-form");
const btnSubmit = document.getElementById("btn-submit");
const campoNombre = document.getElementById("nombre");

let modoRegistro = false; // false = login, true = registro

// 🔄 Alternar entre Login y Registro
btnToggle.addEventListener("click", () => {
  modoRegistro = !modoRegistro;

  if (modoRegistro) {
    tituloForm.textContent = "📝 Crear Cuenta";
    btnSubmit.textContent = "Registrar";
    btnToggle.textContent = "Ya tengo cuenta";
    campoNombre.classList.remove("oculto");
    mensaje.textContent = "";
  } else {
    tituloForm.textContent = "🔐 Iniciar Sesión";
    btnSubmit.textContent = "Ingresar";
    btnToggle.textContent = "Crear cuenta nueva";
    campoNombre.classList.add("oculto");
    mensaje.textContent = "";
  }
});

// 🧾 Enviar formulario
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  mensaje.textContent = "";
  mensaje.style.color = "red";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const nombre = document.getElementById("nombre").value.trim();

  if (modoRegistro && (!nombre || !email || !password)) {
    mensaje.textContent = "Todos los campos son obligatorios";
    return;
  }

  const url = modoRegistro ? REGISTER_URL : LOGIN_URL;
  const payload = modoRegistro ? { nombre, email, password } : { email, password };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      mensaje.textContent = data.message || "❌ Error al procesar la solicitud";
      return;
    }

    if (modoRegistro) {
      mensaje.style.color = "green";
      mensaje.textContent = "✅ Registro exitoso, ahora puedes iniciar sesión";
      setTimeout(() => btnToggle.click(), 1500);
    } else {
      localStorage.setItem("token", data.token);
      mensaje.style.color = "green";
      mensaje.textContent = "✅ Inicio de sesión exitoso";
      setTimeout(() => {
        window.location.href = "inicioSesion.html";
      }, 2000);
    }
  } catch (error) {
    mensaje.textContent = "❌ Error de conexión con el servidor";
  }
});
