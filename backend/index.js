const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')

const clienteController = require('./controller/cliente.controller')
const cafeController = require('./controller/cafe.controller')

const PORT = 3000
const hostname = 'localhost'
// ---------- Middleware ----------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
// --------------------------------
// ---------- Rotas ----------
app.post('/cliente',clienteController.cadastrar)
app.get('/cliente/:id',clienteController.consultar)

app.post('/cafe',cafeController.cadastrar)

app.get('/',(req,res)=>{
    res.status(200).json({message:'Aplicação rodando!!'})
})

// ---------------------------
// ---------- Server ----------
require('./models/rel')
conn.sync()
.then(()=>{
    app.listen(PORT,hostname,()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro ao sincronizar com o Banco de dados!',err)
})