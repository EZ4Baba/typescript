type Student = {
  name: string;
  study(): void;
};

type User = {
  name: string;
  login(): void;
};

type Person = Student | User;

function randomPerson(): Person {
  if (Math.random() < 0.5) {
    return {
      name: "Alice",
      study() {
        console.log("Alic is Studying...");
      },
    };
  } else {
    return {
      name: "Bob",
      login() {
        console.log("Bob is Logging in...");
      },
    };
  }
}

const person = randomPerson();

function isStudent(person: Person): person is Student {
  // return 'study' in person;

  return (person as Student).study !== undefined;
}

if (isStudent(person)) {
  person.study();
} else {
  person.login();
}
