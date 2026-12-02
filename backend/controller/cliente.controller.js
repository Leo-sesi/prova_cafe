const Cliente = require('../models/Cliente')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome ||!valores.email ||!valores.cpf ||!valores.telefone){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        await Cliente.create(valores)
        res.status(200).json({message:' Cliente cadastrado com sucesso!'})
    }catch(err){
        console.error('Erro ao cadastrar o Cliente!',err)
        res.status(500).json({message: 'Erro ao cadastrar o Cliente!'})
    }
}

const consultar = async(req,res)=>{
    const id = req.params.id

    try{
        const dados = await Cliente.findByPk(id)
        if(!dados){
            res.status(400).json({message: 'Cliente não encontrado!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possivel encontrar o Cliente!',err)
        res.status(500).json({message: 'Não foi possivel encontrar o Cliente!'})
    }
}

module.exports = {cadastrar,consultar}