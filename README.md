# Target Record Extraction (Array Searching via .find)

A JavaScript utility that searches through an array of user objects and extracts the first record that matches a specific age criteria—specifically, locating the first user older than 30.

## 🚀 Purpose

When querying collections of data, you often need to locate a single, specific record rather than a group of items (e.g., fetching a specific user by their ID, looking up a product SKU, or finding the first person who qualifies for a specific tier). This script demonstrates how to target and extract individual objects efficiently using declarative JavaScript lookup methods.

## 💻 Code Example

```javascript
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
// Expected Output: { firstName: "Henry", lastName: "Duke", age: 40, status: "active" }