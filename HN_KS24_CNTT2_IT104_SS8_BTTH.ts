class Book {
  id: number;
  title: string;
  author: string;
  year: number;
  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }
}

class TextBook extends Book {
  grade: number;
  constructor(
    id: number,
    title: string,
    author: string,
    year: number,
    grade: number
  ) {
    super(id, title, author, year);
    this.grade = grade;
  }
}

class Comic extends Book {
    studio: string;

    constructor(
    id: number,
    title: string,
    author: string,
    year: number,
    studio: string
  ) {
    super(id, title, author, year);
    this.studio = studio;
  }
}

class Library<T extends Book> {
  books: T[] = [];
  addBook(book: T): void {
    this.books.push(book);
  }
  getBookById(id: number): T | undefined {
    return this.books.find((book) => book.id === id);
  }
  removeBook(id: number): void {
    this.books = this.books.filter((book) => book.id !== id);
  }

  updateBook(id: number, updateBook: T): void {
    let book = this.books.find((book) => book.id === id);
    if (book) {
      book = updateBook;
    } else {
      console.log("Không tìm thấy sách");
    }
  }

  listBooks(): T[] {
    return this.books;
  }
  findBooksByTitleOrAuthor(searchTerm: string): T[] {
    return this.books.filter((book)=> book.title.includes(searchTerm) || book.author.includes(searchTerm));
  }

  getTotalBooks(): number {
    return this.books.length;
  }
  findBookByYear(year: number) {
    return this.books.filter((book) => book.year === year);
  }
}

let lib = new Library<TextBook | Comic>();
lib.addBook({id: 1, title: "book1", author: "author1", year: 1990, grade: 5})
lib.addBook({id: 2, title: "book2", author: "author2", year: 1990, studio: "Mappa"})
lib.addBook({id: 3, title: "book3", author: "author3", year: 1990, studio: "BW"})


console.log("Tìm sách ID 2:", lib.getBookById(2));
lib.updateBook(1, new TextBook(1, "Toán 10 - Bản mới", "Nguyễn Văn A", 2021, 10));
lib.removeBook(3);
console.log("Tìm theo từ khóa:", lib.findBooksByTitleOrAuthor("book"));
console.log("Tổng số sách:", lib.getTotalBooks());
console.log("Sách xuất bản năm 1990:", lib.findBookByYear(1990));
console.log("Danh sách sách:", lib.listBooks());