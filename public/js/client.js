const socket = io();

socket.on('erro', (msg) => alert(msg));

socket.on('entrou', () => {
  document.getElementById('login').classList.add('d-none');
  document.getElementById('chat').classList.remove('d-none');
});

document.getElementById('form-login').addEventListener('submit', (e) => {
  e.preventDefault();
  socket.emit('entrar', document.getElementById('input-nome').value);
});

document.getElementById('form-mensagem').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('input-mensagem');
  socket.emit('mensagem', input.value);
  input.value = '';
});

socket.on('mensagem', (m) => {
  const div = document.createElement('div');
  div.textContent = m.autor + ' (' + m.hora + '): ' + m.texto;
  document.getElementById('mensagens').appendChild(div);
});

socket.on('utilizadores', (lista) => {
  const ul = document.getElementById('lista-utilizadores');
  ul.innerHTML = '';
  lista.forEach((nome) => {
    const li = document.createElement('li');
    li.textContent = nome;
    ul.appendChild(li);
  });
});