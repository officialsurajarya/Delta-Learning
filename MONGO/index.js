const mongoose = require("mongoose");

main()
  .then(() => {
    console.log("Connection Success");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

User.insertMany([
  { name: "Suraj", email: "surajaryatech@gmail.com", age: 50 },
  { name: "Arya", email: "aryatech@gmail.com", age: 30 },
  { name: "Peter", email: "peter@gmail.com", age: 35 },
]).then((data) => {
  console.log(data);
});

// const user2 = new User({
//   name: "Arya",
//   email: "aryatech@gmail.com",
//   age: 22,
// });

// user2
//   .save()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
