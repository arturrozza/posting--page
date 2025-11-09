const postForm = document.querySelector('#postForm');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');
const feed = document.querySelector('#feed');
const mensagem = document.querySelector('#mensagem');

postForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const data = { title: titulo.value, body: conteudo.value, userId: 1 };
  mensagem.textContent = 'Enviando...';

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-type': 'application/json; charset=UTF-8' },
  })
    .then((r) => r.json())
    .then((data) => {
      mensagem.textContent = 'Post criado com sucesso!';
      const article = document.createElement('article');
      article.className = 'post';
      article.innerHTML = `<h2>${data.title}</h2><p>${data.body}</p>`;
      feed.prepend(article);
      postForm.reset();
    })
    .catch((err) => {
      mensagem.textContent = 'Erro ao enviar: ' + err.message;
    });
});