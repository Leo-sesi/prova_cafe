let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click',(e)=>{
    e.preventDefault()

    const valores={

        tipo: document.getElementById('tipo').value,
        peso: Number(document.getElementById('peso').value),
        quantidade: Number(document.getElementById('quantidade').value),
        preco: Number(document.getElementById('preco').value),
        idCliente: Number(document.getElementById('idCliente').value),
        
    }
        
        fetch(`http://localhost:3000/cafe`,{
            method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados =>{
        console.log('Café cadastrado!')

        resposta.innerHTML = ''
        resposta.innerHTML += `${dados.message}`
        resposta.innerHTML +=`<br><br>`
    })
    .catch((err)=>{
        console.error('Não foi possivel cadastrar o Café!',err)
        resposta.innerHTML = ''
        resposta.innerHTML += `${dados.message}`
        resposta.innerHTML +=`<br><br>`
    })


})