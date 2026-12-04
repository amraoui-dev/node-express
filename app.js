// import os from "os"
// const  user = os.userInfo()
// const upTimeSec = os.uptime() / 60
// const upTimeH = Math.floor((upTimeSec) / 24)
// const current = {
//     type: os.type(),
//     release: os.release(),
//     totalMem: os.totalmem(),
//     freeMem: os.freemem()
// }
// console.log(`--------------- Basic info about the OS: ---------------- \n| name: ${current.type}                                           |\n| version: ${current.release}                             |\n| ram: ${current.totalMem}                                      |\n| free ram: ${current.freeMem}                                  |\n| up time: ${upTimeH}                                           |\n --------------------------------------------------------`);

// import path from "path"
// const pathFile =path.join("~",path.sep, "/yessir/hello", "text.txt")
// console.log(path.basename(pathFile))

// const path = require("path");
// const absolute = path.resolve(__dirname, "text.txt");
// console.log(absolute);

// const { readFileSync, writeFileSync } = require("fs");
// const first = readFileSync("./src/first.txt", "utf8");
// const second = readFileSync("./src/second.txt", "utf8");

// console.log(first, second);
// writeFileSync(
//   "./src/result-sync.txt",
//   `here is the two texts in one file:\n${first}\n${second}\nyes sir\n`,
//   { flag: "a" },
// );

// const { log } = require("console");
// const { readFile, writeFile } = require("fs");

// readFile("./src/first.txt", "utf8", (err, result) => {
//   if (err) console.log(err);

//   const first = result;
//   readFile("./src/second.txt", "utf8", (err, result) => {
//     if (err) console.log(err);
//     const second = result;

//     writeFile(
//       "./src/result-async.txt",
//       `here is the two texts in one file:\n${first}\n${second}\nyes sir\n`,
//       (err) => {
//         if (err) log(err);
//       },
//     );
//   });
// });

// CCoool meaning We know now OS PATH and FS internal modules whats next?
// The good old HTTP module

const { log } = require("console");
const http = require("http");

const PORT = 5000;
const server = http.createServer((req, res) => {
  log(req.url);
  if (req.url == "/") {
    res.end("Welcome to our page, make it your place");
  } else if (req.url == "/about") {
    res.end("here is our brief history");
  } else {
    res.end(
      `<h1>Oooooooooooh ooooooops man i think you are in a place you werent supposed to be, 'Make it your place' is a stopid thing to beleive honestly, anyway ${req.url} is a 404</h1>
      <spam>Go Back Boy GBB as short, here </spam><a href="/">GO</a>
      `,
    );
  }
});
server.listen(PORT);
