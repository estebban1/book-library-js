const titleInput = document.querySelector("#titleInput");

const authorInput = document.querySelector("#authorInput");

const statusInput = document.querySelector("#statusInput");

const addBookBtn = document.querySelector("#addBookBtn");

const searchInput = document.querySelector("#searchInput");

const filterInput = document.querySelector("#filterInput");

const booksContainer = document.querySelector("#booksContainer");


let books = JSON.parse(localStorage.getItem("books")) || [];


function renderBooks() {
  booksContainer.innerHTML = "";

  books.forEach(function(book) {

    const bookCard = document.createElement("div");

    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <h3>${book.title}</h3>

      <p>Author: ${book.author}</p>

      <p>Status: ${book.status}</p>

      <button onclick="toggleStatus(${book.id})">
        Toggle Status
      </button>

      <button onclick="deleteBook(${book.id})">
        Delete
      </button>
    `;

    booksContainer.appendChild(bookCard);

  });
}


function addBook() {

  const title = titleInput.value;

  const author = authorInput.value;

  const status = statusInput.value;

  if (!title || !author) {
    return;
  }

  const newBook = {
    id: Date.now(),
    title: title,
    author: author,
    status: status
  };

  books.push(newBook);

  localStorage.setItem(
    "books",
    JSON.stringify(books)
  );

  titleInput.value = "";
  authorInput.value = "";
  statusInput.value = "Not Read";

  renderBooks();
}


function toggleStatus(id) {

  books = books.map(function(book) {

    if (book.id === id) {

      return {
        ...book,
        status:
          book.status === "Read"
            ? "Not Read"
            : "Read"
      };

    }

    return book;

  });

  localStorage.setItem(
    "books",
    JSON.stringify(books)
  );

  renderBooks();
}



function deleteBook(id) {

  books = books.filter(function(book) {
    return book.id !== id;
  });

  localStorage.setItem(
    "books",
    JSON.stringify(books)
  );

  renderBooks();
}



filterInput.addEventListener("change", function() {

  const selectedFilter = filterInput.value;

  let filteredBooks = books;

  if (selectedFilter !== "All") {

    filteredBooks = books.filter(function(book) {
      return book.status === selectedFilter;
    });

  }

  booksContainer.innerHTML = "";

  filteredBooks.forEach(function(book) {

    const bookCard = document.createElement("div");

    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <h3>${book.title}</h3>

      <p>Author: ${book.author}</p>

      <p>Status: ${book.status}</p>

      <button onclick="toggleStatus(${book.id})">
        Toggle Status
      </button>

      <button onclick="deleteBook(${book.id})">
        Delete
      </button>
    `;

    booksContainer.appendChild(bookCard);

  });

});


addBookBtn.addEventListener("click", addBook);

searchInput.addEventListener("input", function() {
  const searchText = searchInput.value.toLowerCase();

  const filteredBooks = books.filter(function(book) {
    return (
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText) ||
      book.status.toLowerCase().includes(searchText)
    );
  });

  booksContainer.innerHTML = "";

  filteredBooks.forEach(function(book) {
    const bookCard = document.createElement("div");

    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <h3>${book.title}</h3>

      <p>Author: ${book.author}</p>

      <p>Status: ${book.status}</p>

      <button onclick="toggleStatus(${book.id})">
        Toggle Status
      </button>

      <button onclick="deleteBook(${book.id})">
        Delete
      </button>
    `;

    booksContainer.appendChild(bookCard);
  });
});


renderBooks();