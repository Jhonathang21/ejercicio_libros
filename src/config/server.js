import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const iniciarServidor = (opcion) => {
  const { app, port = 3000, publicPath = 'src/public' } = opcion;

  // ✅ Servir archivos estáticos
  const publicDir = path.resolve(publicPath);
  app.use(express.static(publicDir));

  // ✅ Ruta principal
  app.get("/", (req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
  });

  // ✅ Si NO está en Vercel, inicia el servidor localmente
  if (process.env.VERCEL !== "1") {
    app.listen(port, () => {
      console.log(`Servidor web corriendo en el puerto ${port}`);
    });
  } else {
    console.log("🚀 Ejecutando en entorno Vercel (sin app.listen)");
  }
};
