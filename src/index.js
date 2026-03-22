const express = require('express');
const { v4: uuidv4 } = require ('uuid');

const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());
app.use((request, response, next) => {
  const {method, url} = request;
  const label = `[${method.toUpperCase()}] ${url}`;

  console.time(label);
  next();
  console.timeEnd(label);
})

app.use((request, response, next) => {
  const {method, url} = request;
  const label = `[${method.toUpperCase()}] ${url}`;

  console.log('---');
  console.time(label);

  next();

  console.timeEnd(label);
});

const books = [];

app.post('/books', (request, response) => {

  const body = request.body;

  console.log(body);

  const { title, author } = request.body;

  const book = { 
    id: uuidv4(),
    title, 
    author
  };

  books.push(book);
  return response.json(book);
});


app.put('/books/:id', (request, response) => {
  const { id } = request.params;
  const { title, author } = request.body;
  const bookIndex = books.findIndex(book => book.id === id);

  // Verificação básica: o livro existe nessa posição?
  if (bookIndex < 0) {
    return response.status(400).json({ error: 'Book not found' });
  }

  const book = { id, title, author };
  books[bookIndex] = book;

  return response.json(book);
});

// Rota para listar todos os livros
// Rota para listar todos os livros
app.get('/books', (request, response) => {
  // 1. Pegamos os termos de busca da URL (ex: ?title=harry)
  const { title, author } = request.query;

  // 2. Criamos uma variável que começa com todos os livros
  let filteredBooks = books;

  // 3. SE existir um título na busca, filtramos o array
  if (title) {
    filteredBooks = filteredBooks.filter(book => 
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  // 4. SE existir um autor na busca, filtramos o que sobrou
  if (author) {
    filteredBooks = filteredBooks.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  // 5. Retornamos apenas o resultado do filtro (ou tudo, se não houver filtro)
  return response.json(filteredBooks);
});

app.delete('/books/:id', (request, response) => {
  const { id } = request.params;
  const bookIndex = books.findIndex(book => book.id === id);

  // Remove 1 item a partir da posição 'id'
  books.splice(bookIndex, 1);

  return response.status(204).send(); // Sucesso sem conteúdo
});

app.listen(3334, () => {
  console.log('📚 Servidor Aesthetic rodando na porta 3334!');
});