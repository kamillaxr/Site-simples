// Ação do botão "Saiba Mais"
document.getElementById('btnAcao').addEventListener('click', () => {
    alert('Bem-vindo(a)! Role a página para baixo para entrar em contato conosco 😊');
});

// Consulta API ViaCEP
document.getElementById('cep').addEventListener('blur', async () => {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    
    if (cep.length !== 8) return;

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if (!dados.erro) {
            alert(`✅ CEP encontrado: ${dados.logradouro}, ${dados.bairro} - ${dados.localidade}/${dados.uf}`);
        } else {
            alert('❌ CEP não encontrado!');
        }
    } catch (erro) {
        alert('⚠️ Erro ao consultar o CEP!');
    }
});

// Envio do formulário
document.getElementById('formContato').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const mensagem = document.getElementById('mensagemSucesso');
    mensagem.textContent = '🎉 Obrigado pela mensagem! Entraremos em contato em breve.';
    mensagem.classList.add('mensagem-sucesso');
    
    // Limpa o formulário
    e.target.reset();

    // Esconde a mensagem após 5 segundos
    setTimeout(() => {
        mensagem.classList.remove('mensagem-sucesso');
    }, 5000);
});