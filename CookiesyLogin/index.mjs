import express from 'express'
import cookieParser from 'cookie-parser'

const PUERTO = 3000

const app = express()

//json
app.use(express.json())
//urlencoded
app.use(express.urlencoded({extended:true}))

function chequearCookie(req, res, next){

    const sesionID = req.signedCookies['sesionId']

    if(sesionID === 'minumerodesesion'){
        return next()
    }

    return res.redirect('/login')   

}

//admin
app.use('/admin', chequearCookie,express.static('./front-end/front-admin'))

//login
app.use('/login', express.static('./front-end/front-login'))


app.post('/autenticacion',(req,res)=>{

    const {usuario,clave} = req.body

    if(usuario != 'admin' || clave != '123456'){
        return res.redirect('/login')
    }

    console.log(req.body)
    res.cookie('sesionID', 'minumerodesesion',{
        signed:true,
        httpOnly:true,
        sameSite:'lax',
        secure:true
        
    })
    //res.send('logueado')
    res.redirect('/admin')

})

app.listen(PUERTO)  