import http from "http";
import { URL } from "url";

const Contenedor = http.createServer((req: any, res: any) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

  // Si el usuario no escribe el parámetro,
    // se utilizará automáticamente "visitante".
  if (url.pathname === "/hora-saludo") { // RUTA ESPERADA  hora-saludo?nombre=Gustavo
    const nombre = url.searchParams.get("nombre") ?? "visitante";
    const hora = new Date().getHours();

    const saludo = hora < 12 ? "Buenos días"
        : hora < 19 ? "Buenas tardes"
        : "Buenas noches";
    
        // Indicamos que la respuesta fue correcta.
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<h1>${saludo}, ${nombre}!</h1>`);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain;" });
res.end("No se encuentra la ruta solicitada");
});

Contenedor.listen(3006, () => console.log(`✅ Estamos dentro de un Servidor escuchando en http://localhost:3006`));


//Al levantar en la termina el  http://localhost:3006  el resultado seria RUTA NO ENCONTRADA ENTONCES AGREGAMO ESTO EN LA RUTA  http://localhost:3006/hora-saludo?nombre=Gustavo  Y TODO FUNCIONA PERFECTO ✅