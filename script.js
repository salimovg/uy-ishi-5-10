use library

db.createCollection("users");
db.createCollection("books");
db.createCollection("orders");

db.users.insertOne({
  name: "Ali",
  age: 20
});
db.books.insertOne({
  title: "Atom odatlar",
  price: 20.000,
  inStock: 5
});
db.orders.insertOne({
  book_id: "1",
  user_id: "1",
  total_price: 20.000
});

function register(name, age) {
  db.users.insertOne({
    name: name,
    age: age
  })
}
function deleteBook(title) {
  db.books.deleteOne({
    title: title
  })
}
function add(title, price, inStock) {
  db.books.insertOne({
    title: title,
    price: price,
    inStock: inStock
  })
}
function getAllBooks() {
  db["books"].find()
}
function getOne(title) {
  db["books"].findOne({
    title: title
  })
}
function updateBook(title, price, inStock) {
  db["books"].update({
    title: title,
    price: price,
    inStock: inStock
  })
}
function addOrder(book_id, user_id, total_price) {
  db.insertOne({
    book_id: book_id,
    user_id: user_id,
    total_price: total_price
  })
}
function removeOrder(book_id, user_id) {
  db.deleteOne({
    book_id: book_id,
    user_id: user_id
  })
}