import express from 'express'
import './iniciarEnv.mjs'
import rutasProductos from './modulos/productos/rutas.productos.mjs';

//console.log(process.env);

const PUERTO = process.env.PUERTO || 3000

const app = express()

app.use(rutasProductos)

app.listen(PUERTO)

