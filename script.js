document.addEventListener('DOMContentLoaded', () => {
    // 1. Geração dos números de 1 a 10000
    const container = document.getElementById('rifaContainer');
    const totalNumeros = 10000;
    
    // Evita gerar todos os 10000 elementos de uma vez para não travar o navegador
    // Vamos gerar apenas a estrutura e a funcionalidade de busca,
    // já que exibir 10000 divs é pesado e desnecessário.
    // Para fins práticos e de performance, o container ficará vazio,
    // e a busca focará diretamente no número.

    // Gera um elemento 'p' para explicar a funcionalidade (já que não listaremos 10000 itens)
    const aviso = document.createElement('p');
    aviso.textContent = `A lista completa de 10000 números não é exibida para evitar lentidão. Use a caixa de busca acima para encontrar um número específico.`;
    aviso.style.color = '#dc3545';
    aviso.style.textAlign = 'center';
    container.appendChild(aviso);
});

// 2. Função de Busca/Filtro
function buscarNumero() {
    const input = document.getElementById('searchInput');
    const numeroBusca = parseInt(input.value);
    const container = document.getElementById('rifaContainer');

    // Limpa qualquer destaque anterior
    const destaqueAnterior = document.querySelector('.destaque');
    if (destaqueAnterior) {
        destaqueAnterior.remove(); // Remove o número destacado anterior
    }

    if (isNaN(numeroBusca) || numeroBusca < 1 || numeroBusca > 10000) {
        alert('Por favor, insira um número válido entre 1 e 10000.');
        input.focus();
        return;
    }

    // Cria e insere o elemento do número buscado com destaque
    const elementoDestacado = document.createElement('div');
    elementoDestacado.className = 'numero-rifa destaque';
    elementoDestacado.id = `numero-${numeroBusca}`;
    elementoDestacado.textContent = numeroBusca;

    // Remove o aviso de não exibição (se existir)
    const aviso = container.querySelector('p');
    if(aviso) {
        aviso.remove();
    }

    // Adiciona o elemento destacado no container, simulando a localização
    container.appendChild(elementoDestacado);
    
    // Garante que o elemento fique visível (scroll para ele)
    elementoDestacado.scrollIntoView({ behavior: 'smooth', block: 'center' });

    alert(`O número ${numeroBusca} foi encontrado e destacado abaixo.`);
}document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('rifaContainer');
    const totalNumeros = 10000;

    // 1. Gera todos os 10000 números e adiciona a funcionalidade de clique
    for (let i = 1; i <= totalNumeros; i++) {
        const elementoRifa = document.createElement('div');
        elementoRifa.className = 'numero-rifa';
        elementoRifa.id = `numero-${i}`;
        elementoRifa.textContent = i;
        
        // Adiciona o evento de clique para "mexer/atualizar"
        elementoRifa.addEventListener('click', () => {
            marcarNumero(i, elementoRifa);
        });

        container.appendChild(elementoRifa);
    }
});

/**
 * Função para marcar um número como vendido/ocupado e salvar o estado.
 * @param {number} numero - O número da rifa.
 * @param {HTMLElement} elemento - O elemento <div> do número.
 */
function marcarNumero(numero, elemento) {
    if (elemento.classList.contains('vendido')) {
        // Se já está vendido, desmarca
        elemento.classList.remove('vendido');
        // Ação: O número está agora "disponível"
        console.log(`Número ${numero} DESMARCADO (Disponível)`);
        
    } else {
        // Se não está vendido, marca como vendido
        elemento.classList.add('vendido');
        // Ação: O número está agora "VENDIDO"
        console.log(`Número ${numero} MARCADO (Vendido)`);
    }
    
    // NOTA IMPORTANTE: Para salvar o estado permanentemente,
    // você precisaria de um banco de dados (backend), o que não
    // é possível apenas com HTML, CSS e JavaScript puro no cliente.
    // Esta atualização é APENAS visual e temporária (até você atualizar a página).
    
    // Para uma solução de salvamento simples, usaremos o LocalStorage (ver próximo passo)
    salvarEstadoRifa();
}

// 2. Função de Busca/Filtro
function buscarNumero() {
    const input = document.getElementById('searchInput');
    const numeroBusca = parseInt(input.value);
    
    // Limpa destaque anterior
    const destaqueAnterior = document.querySelector('.destaque');
    if (destaqueAnterior) {
        destaqueAnterior.classList.remove('destaque');
    }

    if (isNaN(numeroBusca) || numeroBusca < 1 || numeroBusca > 10000) {
        alert('Por favor, insira um número válido entre 1 e 10000.');
        input.focus();
        return;
    }

    const elementoDestacado = document.getElementById(`numero-${numeroBusca}`);
    
    if (elementoDestacado) {
        elementoDestacado.classList.add('destaque');
        // Rola a página até o número
        elementoDestacado.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Opcional: remover o destaque após alguns segundos
        setTimeout(() => {
            elementoDestacado.classList.remove('destaque');
        }, 3000);
        
    } else {
        alert(`O número ${numeroBusca} não existe no intervalo (1 a 10000).`);
    }
}