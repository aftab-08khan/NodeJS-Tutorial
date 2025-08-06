const fs = require("fs");
const os = require("os");
// console.log(os.cpus().length);

// Sync.... Blocking Request
// fs.writeFileSync("test.txt", "Hello World Sync!!!");

// Async.... Non Blocking Request
// fs.writeFile("test.txt", "Hello World Async !!!", (error) => {});

// Read File Sync
// const res = fs.readFileSync("./test.txt", "utf-8");
// console.log("Result : ", res);

// Read File Async
// fs.readFile("./test.txt", "utf-8", (error, result) => {
//   if (error) {
//     console.log(error);
//   } else {
//     console.log("Result :", result);
//   }
// });

// Append Files Sync

// fs.appendFileSync("./test.txt", `I am ${Math.floor(Math.random() * 6) + 1}\n`);
