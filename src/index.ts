import express from "express";
import contactosRouter from "./routes/contactos.js";
import albumesRouter from "./routes/albumes.js"
import cancionesRouter from "./routes/canciones.js"

const app = express();
const PORT = 3001;

app.use(express.json());

//para delegar a cual método
app.use("/contactos", contactosRouter);
app.use("/albumes", albumesRouter);
app.use("/canciones", cancionesRouter);

app.listen(PORT, ()=>{
    console.log("Servidor corriendo en el puerto: ", PORT);
})



