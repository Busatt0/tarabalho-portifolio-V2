const form = document.getElementById('contato');
const campoNome = form.querySelector('.nome');
const campoEmail = form.querySelector('.email');
const campoMensagem = form.querySelector('.mensagem');
const mensagens = document.getElementById('mensagens');

function mostrarMensagem(texto, tipo) {
  mensagens.textContent = '';
  mensagens.className = `aviso ${tipo}`;
  mensagens.innerHTML = texto;
  mensagens.style.display = 'block';
  mensagens.focus?.();
}

function validarEmailSimples(email) {
  // requisito mínimo: conter "@"
  return typeof email === 'string' && email.includes('@');
}

form.addEventListener('submit', function (e) {
  e.preventDefault(); // evita envio/reload
  const nome = (campoNome.value || '').trim();
  const email = (campoEmail.value || '').trim();
  const mensagem = (campoMensagem.value || '').trim();

  const erros = [];

  if (!nome) erros.push('• Preencha o nome.');
  if (!email) {
    erros.push('• Preencha o e-mail.');
  } else if (!validarEmailSimples(email)) {
    erros.push('• Informe um e-mail válido');
  }
  if (!mensagem) erros.push('• Preencha a mensagem.');

  if (erros.length > 0) {
    mostrarMensagem(erros.join('<br>'), 'erro');
    return;
  }

  // Tudo válido
  mostrarMensagem('✅ Mensagem enviada com sucesso!', 'sucesso');

  // (Opcional) limpar o formulário
  campoNome.value = '';
  campoEmail.value = '';
  campoMensagem.value = '';
});
