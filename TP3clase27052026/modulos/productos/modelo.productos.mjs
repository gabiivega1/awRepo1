import pool from './controlador.productos.mjs'

export async function obtenerTodos(req, res){

    const productos = await modelo.obtenerTodos()

    if(productos.length > 0){
        return res.status(404).json({mensaje: 'Registros no encontrados'})
    }

    res.json(productos)
}

