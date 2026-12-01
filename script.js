let books = JSON.parse(localStorage.getItem("books")) || [];

function saveBooks() {
    localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let genre = document.getElementById("genre").value;

    if (title === "" || author === "" || genre === "") {
        alert("Please fill all fields!");
        return;
    }

    books.push({
        title: title,
        author: author,
        genre: genre,
        available: true
    });

    saveBooks();
    displayBooks();

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("genre").value = "";
}

function displayBooks(list = books) {
    let bookList = document.getElementById("bookList");
    bookList.innerHTML = "";

    list.forEach((book, index) => {
        let div = document.createElement("div");
        div.className = "book";

        div.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Genre: ${book.genre}</p>
            <p class="${book.available ? 'available' : 'borrowed'}">
                ${book.available ? 'Available' : 'Borrowed'}
            </p>
            <button onclick="toggleBook(${index})">
                ${book.available ? 'Borrow' : 'Return'}
            </button>
            <button onclick="deleteBook(${index})">Delete</button>
        `;

        bookList.appendChild(div);
    });
}

function toggleBook(index) {
    books[index].available = !books[index].available;
    saveBooks();
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    saveBooks();
    displayBooks();
}

function searchBooks() {
    let query = document.getElementById("search").value.toLowerCase();

    let filtered = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );

    displayBooks(filtered);
}

displayBooks();v
