import * as modelo from './modelo.productos.mjs'

export async function obtenerTodos(req, res){

    const productos = await modelo.obtenerTodos()

    if(producto.length === 0){
        res.status(404).json({ mensaje: `Producto con id ${id} no encontrado`})
    }


}