import express from "express";
import dotenv from "dotenv";
import personagensRoutes from "./src/routes/personagensRoutes.js"

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3004;

app.get("/",(req,res) => {
    res.send("Servidor funcionando")
})

app.use("/personagens",personagensRoutes)

app.listen(serverPort, () => {
    console.log(`Servidor rodando em http://localhost:${serverPort}`)
})