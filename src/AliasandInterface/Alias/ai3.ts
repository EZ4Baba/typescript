type Book = {
  readonly title: string;
  price: number;
  printauhtor(): void;
};

// include all properties of Book and add discount
type DiscountedBook = Book & {
  discount: number;
};

const book1: Book = {
  title: "The Great Gatsby",
  price: 10.99,
  printauhtor() {
    console.log("Author: F. Scott Fitzgerald");
  },
};
const book2: Book = {
  title: "To Kill a Mockingbird",
  price: 8.99,
  printauhtor() {
    console.log("Author: Harper Lee");
  },
};

const discountedBook: DiscountedBook = {
  title: "1984",
  price: 12.99,
  discount: 0.2,
  printauhtor() {
    console.log("Author: George Orwell");
  },
};

const discountedBook2: Book & { discount: number } = {
  title: "Brave New World",
  price: 9.99,
  discount: 0.15,
  printauhtor() {
    console.log("Author: Aldous Huxley");
  },
};

// book1.title = "The Great Gatsby - Revised Edition"; // Error: Cannot assign to 'title' because it is a read-only property.
