type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

const john: User = {
  name: "John",
  age: 30,
  isAdmin: true,
};

function createUser(user: User): User {
  return user;
}

createUser(john);
