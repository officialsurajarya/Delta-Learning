const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("Connection Successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
  {
    from: "neha",
    to: "preeti",
    msg: "Send me notes of exam",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "aman",
    msg: "Did you complete the assignment?",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "neha",
    msg: "Call me when you are free",
    created_at: new Date(),
  },
  {
    from: "amit",
    to: "rohit",
    msg: "Meeting is postponed to tomorrow",
    created_at: new Date(),
  },
  {
    from: "preeti",
    to: "neha",
    msg: "I will share the notes tonight",
    created_at: new Date(),
  },
  {
    from: "suman",
    to: "ravi",
    msg: "Project deadline is next week",
    created_at: new Date(),
  },
  {
    from: "kajal",
    to: "priya",
    msg: "Happy Birthday 🎉",
    created_at: new Date(),
  },
  {
    from: "rohit",
    to: "amit",
    msg: "Send me the PPT file",
    created_at: new Date(),
  },
  {
    from: "aman",
    to: "rahul",
    msg: "Let's study together tomorrow",
    created_at: new Date(),
  },
  {
    from: "ravi",
    to: "suman",
    msg: "Thanks for the help",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);
