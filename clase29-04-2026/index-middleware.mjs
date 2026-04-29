import express from 'express'

const puerto = 3000

const app = express()

function middleware1(req, res, next){

    console.log(middleware1)    
    
    const existeUsuario = false
    if(existeUsuario){

        console.log('Usuario existe')
        return next()
    }

    console.log('Usuario no existe')
    res.status(403).send('Usuario no registrado')
}

app.get('/',middleware1, (req,res)=>{

    console.log('ejecucion Callback final')
    res.send('Hola')
})

app.listen(puerto, () =>{
    console.log(`https://localhost:${puerto}`)
})



