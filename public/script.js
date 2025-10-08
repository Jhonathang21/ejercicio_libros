const API_URL = 'http://localhost:8000/libros'; // Asume que tu ruta base es la raíz del servidor

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-libro');
  const container = document.getElementById('libros-container');

  const cargarLibros = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.status === 204) {
        container.innerHTML = '<p>No hay libros en la base de datos.</p>';
        return;
      }
      const libros = await res.json();
      container.innerHTML = libros.map(libro => `
        <div class="libro">
          <strong>${libro.titulo}</strong> - ${libro.autor} (${libro.aniodepublicacion})<br>
          Género: ${libro.genero}, Idioma: ${libro.idioma}
        </div>
      `).join('');
    } catch (error) {
      container.innerHTML = `<p>Error al cargar libros: ${error.message}</p>`;
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nuevoLibro = {
      titulo: form.titulo.value.trim(),
      autor: form.autor.value.trim(),
      genero: form.genero.value.trim(),
      aniodepublicacion: parseInt(form.aniodepublicacion.value),
      idioma: form.idioma.value.trim()
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoLibro)
      });

      if (!res.ok) {
        const error = await res.json();
        alert('Error: ' + error.message);
        return;
      }

      form.reset();
      await cargarLibros(); // recargar lista
    } catch (error) {
      alert('Error al guardar libro: ' + error.message);
    }
  });

  cargarLibros(); // Cargar al inicio
});
