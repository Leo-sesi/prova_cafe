let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click',(e)=>{
    e.preventDefault()

    const idCliente = Number(document.getElementById('idCliente').value)

    fetch(`http://localhost:3000/cliente/${idCliente}`)
.then(res => res.json())
.then(dados =>{
    
    resposta.innerHTML = ''
    resposta.innerHTML +=`<div>
    <br><br>Nome:${dados.nome}<br><br>
    <br><br>email:${dados.email}<br><br>
    <br><br>Cpf:${dados.cpf}<br><br>
    <br><br>Telefone:${dados.telefone}<br><br>
    <div>`
})
.catch((err)=>{
    console.error('Erro ao consultar os dados!',err)
    resposta.innerHTML ='<br><br> Erro ao conectar com o servidor<br><br>'
})

})