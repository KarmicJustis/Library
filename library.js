const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;   
}

Book.prototype.info = function(){
      if(this.read){ 
          return `${this.title} by 
            ${this.author} has ${this.pages} pages,
            and you have read it`;
          }
      else{
          return `${this.title} by 
            ${this.author} has ${this.pages} pages,
            and you have NOT read it`;
          }
    }


document.getElementById("addForm").addEventListener("submit", (e) =>
{
  e.preventDefault();

  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const pagesInput = document.getElementById("pages");
  const readInput = document.getElementById("read");

  const book = new Book(titleInput.value, 
    authorInput.value, pagesInput.value, readInput.checked);

  myLibrary.push(book);

  console.log(myLibrary);

  e.target.reset();
}
);

function deleteArray() {
  
  const userInput = document.getElementById("deleteBar").value.toLowerCase();
  const resultText = document.getElementById("deleteMessage");

  // Prevent searching on an empty input
  if (!userInput.trim()) {
    resultText.textContent = "";
    return;
  }

  const bookIndex = myLibrary.findIndex(book => book.title.toLowerCase() === userInput);

  // findIndex returns -1 if no match is found
  if (bookIndex !== -1) {
    const isFound = myLibrary[bookIndex];
    resultText.textContent = `Match found! "${userInput}" is in the array ${isFound.info()}`;
    resultText.style.color = "green";
    
    const deleteButton = document.getElementById("deleteButton");

    // Use direct onclick assignment to overwrite any previous listeners
    deleteButton.onclick = function deleteBook() {
      myLibrary.splice(bookIndex, 1); // Uses the numeric index found earlier
      
      // Clean up UI after successful deletion
      resultText.textContent = "Book deleted successfully!";
      resultText.style.color = "blue";

      document.getElementById("deleteBar").value = ""; 
      document.getElementById("deleteButton").onclick = null; 
  } }
  else {
    resultText.textContent = "Not found.";
    resultText.style.color = "red";
    
    // Disable the delete button if no match is found
    document.getElementById("deleteButton").onclick = null;
  }
}





