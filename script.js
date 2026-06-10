const users = [
  {
    firstName: "Peter",
    lastName: "Moore",
    age: 30,
    status: "active",
  },
  {
    firstName: "John",
    lastName: "Snow",
    age: 20,
    status: "inactive",
  },
  {
    firstName: "Henry",
    lastName: "Duke",
    age: 40,
    status: "active",
  },
  {
    firstName: "Merry",
    lastName: "Jane",
    age: 30,
    status: "inactive",
  },
];

const result = users.find((user) => user.age > 30);

console.log(result);
