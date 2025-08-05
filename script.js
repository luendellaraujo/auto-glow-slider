// Seleciona os botões de navegação (anterior e próximo)
const backButton = document.getElementById('back')
const nextButton = document.getElementById('next')

// Seleciona todos os itens do carrossel 
const items = document.querySelectorAll('.item')

// Seleciona todos os dots (indicadores de posição) 
const dots = document.querySelectorAll('.dot')

// Seleciona o indicador numérico 
const numberIndicator = document.querySelector('.numbers')

// Seleciona a lista que contém os itens  
const list = document.querySelector('.list')

let active = 0; // Variável que controla o item ativo no carrossel 
const total = items.length // Armazena o total de itens no carrossel 
let timer; // Variável para armazenar o temporizador do autoplay 

// Função principal que atualiza o carrossel
function update(direction) {
    // Remove a classe 'active' do item atual 
    document.querySelector('.item.active').classList.remove('active')

    // Remove a classe 'active' do dot atual 
    document.querySelector('.dot.active').classList.remove('active')

    // Avança para o próximo item (se direction > 0) 
    if (direction > 0) {
        active = active + 1

        // Se chegar ao final, volta para o primeiro item 
        if (active == total) {
            active = 0
        }
    }

    // Volta para o item anterior (se direction < 0) 
    else if (direction < 0) {
        active = active - 1

        // Se estiver no primeiro item, vai para o último 
        if (active < 0) {
            active = total - 1
        }
    }

    // Adiciona a classe 'active' ao novo item selecionado 
    items[active].classList.add('active')

    // Atualiza o dot correspondente 
    dots[active].classList.add('active')

    // Atualiza o indicador numérico 
    numberIndicator.textContent = String(active + 1).padStart(2, '0')

}

// Limpa o temporizador anterior (evita conflitos) 
clearInterval(timer)

// Configura o autoplay (rotação automática a cada 5 segundos) 
timer = setInterval(() => {
    update(1) // Avança automaticamente 
}, 5000);

// Evento de clique no botão "Anterior" 
backButton.addEventListener('click', () => {
    update(-1) // Move para trás 
})

// Evento de clique no botão "Próximo" 
nextButton.addEventListener('click', () => {
    update(1) // Move para frente 
})