interface Book {
  readonly isbn: number;
  title: string;
  author: string;
  genere?: string;
  price: number;
  //method
  printAuthor(): void;
  printTitle(arg: string): void;
  printgenere(arg?: string): void;
}

const deepwork: Book = {
  isbn: 123,
  title: "Deep Work",
  author: "Cal Newport",
  genere: "Self-help",
  price: 19.99,
  printAuthor() {
    console.log(`Author: ${this.author}`);
  },
  printTitle(arg) {
    console.log(`Title: ${this.title}, Arg: ${arg}`);
  },
  printgenere(arg) {},
};

deepwork.printTitle("Special Edition");
