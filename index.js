const express = require('express');
const app = express();

// Test root

const books = [
    { id: 1, title: "Book One", author: "Author One1" },
    { id: 2, title: "Book Two", author: "Author Two2." },
    { id: 3, title: "Book Three", author: "Author Three3." }
];

app.use(express.json());

app.post('/books',(req,res)=>{

  const {title, author} = req.body;

  if (!title || title === '')
return res.status(400).json({ error: 'title is required' });
if (!author || author == '')
return res.status(400).json({ error: 'author is required' });
const id =books.length;
const book = { id, title, author }; 
books.push(book);
return res.status(201).json({ message: 'Book created success', id });

})

app.delete('/books/:id',(req,res) =>{
  const id =parseInt(req.params.id);

  if(isNaN(id))
    return res.status(400).json({ error: 'Invalid book ID' });

  const indextoDelete = books.findIndex(e => e.id === id)

  if(indextoDelete < 0)
    return res.status(404).json({ error: `Book not found for the id ${id}...` });
  books.splice(indextoDelete,1);
  return res.json({ message: 'Book deleted successfully' });


})
app.get('/', (req, res) => {
    res.send("Home working");
});

// GET all books
app.get('/books', (req, res) => {
    res.send(books);
  
});

// GET book by ID
app.get('/books/:id', (req, res) => {
  
      res.set('Cache-Control', 'no-store');
      const id = parseInt(req.params.id);
      const book = books.find(e => e.id === id);
      if (!book) {
          return res.status(404).send("Book not found for the id ${id}...");
      }
      res.send(book);
     
});




app.listen(8000, '127.0.0.1', () => {
    console.log("server is running on port 8000");
});