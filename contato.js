const telefone = document.getElementById('telefone');
const formulario = document.getElementById('form-contato');
const statusContato = document.getElementById('status-contato');

telefone.addEventListener('input', () => {
    const n = telefone.value.replace(/\D/g, '').slice(0, 11);
    let texto = n.length ? '(' + n.slice(0, 2) : '';
    if (n.length > 2) texto += ') ' + n.slice(2, n.length === 11 ? 7 : 6);
    if (n.length > 6) {
        const resto = n.slice(n.length === 11 ? 7 : 6);
        if (resto) texto += '-' + resto;
    }
    telefone.value = texto;
});

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const botao = formulario.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.textContent = 'Enviando...';
    statusContato.textContent = 'Aguarde...';
    setTimeout(() => {
        formulario.reset();
        botao.disabled = false;
        botao.textContent = 'Enviar mensagem';
        statusContato.textContent = 'Mensagem enviada com sucesso! (simulação)';
    }, 900);
});
