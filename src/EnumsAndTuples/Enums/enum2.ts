enum UserRole {
  Admin = "Admin",
  User = "User",
  Guest = "Guest",
}

type User = {
  id: number;
  name: string;
  role: UserRole;
  contact: [string, string];
};

const u1: User = {
  id: 1,
  name: "Alice",
  role: UserRole.Admin,
  contact: ["abc@gmail.com", "3232323232"],
};

function createUser(user: User): User {
  return user;
}

const user = createUser(u1);
console.log(user);
