const API_URL = "http://localhost:8000/auth/login";

const form = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      mensaje.textContent = data.message || "Error al iniciar sesión";
      return;
    }

    // Guardamos el token en localStorage
    localStorage.setItem("token", data.token);
    mensaje.style.color = "green";
    mensaje.textContent = "✅ Inicio de sesión exitoso";

    // Redirigir después de 2 segundos
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 2000);
  } catch (error) {
    mensaje.textContent = "Error de conexión con el servidor";
  }
});
