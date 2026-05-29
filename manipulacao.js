const container = document.getElementById('container');
const botao = document.getElementById('botao');
botao.style.borderRadius = '40px'; 
  const dados = [{id:1,frase:'Só vence amanhã se não disistir hoje', imagem:'🌟' },
        {id:2,frase:'Você inspira pessoas que fingem não te ver', imagem:'😉' },
        {id:3,frase:'Se você faria melhor no lugar do outro, porque não aproveita pra fazer melhor estando no seu ?', imagem:'🔥' },
        {id:4,frase:'Melhor do que ser reconhecido e ser alguém que vale a pena conhecer', imagem:'☁️' },
        {id:5,frase:'O teu único limite é aquele que tu acreditas ter. Supera-te!', imagem:'😛' },
        {id: 6, frase: 'Não esperes pelo momento perfeito. Pega no momento e torna-o perfeito.', imagem: '⭐'},
        {id: 7, frase: 'Fazer o que gostas é liberdade. Gostares do que fazes é felicidade!', imagem: '❤️🦋'},
        {id: 8, frase: 'As mudanças são como borboletas: podem ser assustadoras, mas levam-nos a voar.', imagem: '🦋🦋'}
, {id: 9, frase:'"A coragem não é ausência do medo; é a persistência apesar do medo.", imagem:' ~K ~K'}
   ];

botao.addEventListener('click',()=>{
   let index = 0;
    botao.disabled = true; // Desativa o botão enquanto mostra as frases

    // Função que cria e mostra uma frase
    const mostrarProximaFrase = () => {
        container.innerHTML = ''; // Limpa a frase anterior

        if (index < dados.length) {
            const item = dados[index];
            
            const div = document.createElement('div');
            div.className = 'card-piscante'; // Adiciona a animação CSS

            div.innerHTML = `
               <p style="color: #666; margin: 0; font-size: 0.9rem;">#${item.id}</p>
                <h2 style="color: #222; margin: 15px 0; font-size: 1.5rem;">${item.frase}</h2>
                <div style="font-size: 4rem; margin-top: 10px;">${item.imagem}</div>
            `;

            container.appendChild(div);
            index++;
        } else {
            // Quando acabar as frases
            clearInterval(intervalo);
            botao.disabled = false;
            container.innerHTML = '<p style="color: white; font-weight: bold; font-size: 1.5rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">Fim das mensagens inspiradoras! ✨</p>';
        }
    };

    // Inicia mostrando a primeira e define o tempo (ex: 10 segundo por frase)
    mostrarProximaFrase();
    const intervalo = setInterval(mostrarProximaFrase, 10000); 
});
