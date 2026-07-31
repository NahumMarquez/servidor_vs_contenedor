// servidor estatico

import * as http from "http";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";  //Importamos fileURLToPath como el proyecto utiliza módulos

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const Servidor = http.createServer((req: any, res: any) => {
    const archivo = path.join(__dirname, "..", "public", "saludo.html");

    // Intentamos leer el archivo saludo.html desde el disco
    fs.readFile(archivo, (error, contenido) => {
        if (error) {
            // Código HTTP 404 = Archivo no encontrado
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Archivo no encontrado");
            return;
        }

        //Todo salio bien y solo no calcula nada solo lee y entrega
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(contenido);
    });
});

Servidor.listen(3005, () => {console.log("✅ Estoy corriendo en un servidor estatico http://localhost:3005/");});
