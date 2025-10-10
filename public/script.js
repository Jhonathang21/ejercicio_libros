// 🚫 Bloquear acceso si no hay token
document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Debes iniciar sesión primero");
    window.location.href = "index.html";
  }
});


const API_URL = 'https://ejercicio-libros.vercel.app/libros';
const vista = document.getElementById('vista');

// Botones del menú
document.getElementById('btn-ver').addEventListener('click', mostrarLibros);
document.getElementById('btn-crear').addEventListener('click', mostrarFormularioCrear);
document.getElementById('btn-actualizar').addEventListener('click', mostrarFormularioActualizar);
document.getElementById('btn-eliminar').addEventListener('click', mostrarFormularioEliminar);

// ========== OBTENER LIBROS ==========
async function mostrarLibros() {
  vista.innerHTML = "<h2>📚 Lista de Libros</h2>";
  try {
    const res = await fetch(API_URL);
    if (res.status === 204) {
      vista.innerHTML += "<p>No hay libros en la base de datos.</p>";
      return;
    }
    const libros = await res.json();
    vista.innerHTML += libros.map(libro => `
      <div class="libro">
        <strong>${libro.titulo}</strong> - ${libro.autor} (${libro.aniodepublicacion})<br>
        Género: ${libro.genero}, Idioma: ${libro.idioma} <br>
        <small>ID: ${libro._id}</small>
      </div>
    `).join('');
  } catch (err) {
    vista.innerHTML += `<p>Error: ${err.message}</p>`;
  }
}

// ========== CREAR LIBRO ==========
function mostrarFormularioCrear() {
  vista.innerHTML = `
    <h2>➕ Crear Libro</h2>
    <form id="form-crear">
      <input type="text" name="titulo" placeholder="Título" required />
      <input type="text" name="autor" placeholder="Autor" required />
      <input type="text" name="genero" placeholder="Género" required />
      <input type="number" name="aniodepublicacion" placeholder="Año de publicación" required />
      <input type="text" name="idioma" placeholder="Idioma" required />
      <button type="submit">Guardar</button>
    </form>
  `;

  document.getElementById('form-crear').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.aniodepublicacion = parseInt(data.aniodepublicacion);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Error al crear libro');
      alert('Libro creado correctamente');
      mostrarLibros();
    } catch (err) {
      alert(err.message);
    }
  });
}

// ========== ACTUALIZAR LIBRO ==========
function mostrarFormularioActualizar() {
  vista.innerHTML = `
    <h2>✏️ Actualizar Libro</h2>
    <form id="form-actualizar">
      <input type="text" name="id" placeholder="ID del libro a actualizar" required />
      <input type="text" name="titulo" placeholder="Nuevo título" />
      <input type="text" name="autor" placeholder="Nuevo autor" />
      <input type="text" name="genero" placeholder="Nuevo género" />
      <input type="number" name="aniodepublicacion" placeholder="Nuevo año" />
      <input type="text" name="idioma" placeholder="Nuevo idioma" />
      <button type="submit">Actualizar</button>
    </form>
  `;

  document.getElementById('form-actualizar').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const { id, ...campos } = data;
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(campos)
      });
      if (!res.ok) throw new Error('Error al actualizar libro');
      alert('Libro actualizado correctamente');
      mostrarLibros();
    } catch (err) {
      alert(err.message);
    }
  });
}

// ========== ELIMINAR LIBRO ==========
function mostrarFormularioEliminar() {
  vista.innerHTML = `
    <h2>🗑️ Eliminar Libro</h2>
    <form id="form-eliminar">
      <input type="text" name="id" placeholder="ID del libro a eliminar" required />
      <button type="submit" style="background-color: red;">Eliminar</button>
    </form>
  `;

  document.getElementById('form-eliminar').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = e.target.id.value;
    if (!confirm('¿Seguro que deseas eliminar este libro?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Error al eliminar libro');
      alert('Libro eliminado correctamente');
      mostrarLibros();
    } catch (err) {
      alert(err.message);
    }
  });
}

const btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
  const confirmar = confirm("¿Deseas cerrar sesión?");
  if (confirmar) {
    localStorage.removeItem("token"); // eliminar token
    window.location.href = "index.html"; // redirigir al login
  }
});

// Mostrar libros por defecto al cargar
mostrarLibros();
