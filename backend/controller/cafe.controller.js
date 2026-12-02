const Cafe = require('../models/Cafe')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.tipo ||!valores.peso ||!valores.quantidade ||!valores.preco ||!valores.idCliente){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        await Cafe.create(valores)
        res.status(200).json({message:' Café cadastrado com sucesso!'})
    }catch(err){
        console.error('Erro ao cadastrar o Café!',err)
        res.status(500).json({message: 'Erro ao cadastrar o Café!'})
    }
}

module.exports = {cadastrar}