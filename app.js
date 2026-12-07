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

// const { log } = require("console");
// const http = require("http");

// const PORT = 5000;
// const server = http.createServer((req, res) => {
//   log(req.url);
//   if (req.url == "/") {
//     res.end("Welcome to our page, make it your place");
//   } else if (req.url == "/about") {
//     res.end("here is our brief history");
//   } else {
//     res.end(
//       `<h1>Oooooooooooh ooooooops man i think you are in a place you werent supposed to be, 'Make it your place' is a stopid thing to beleive honestly, anyway ${req.url} is a 404</h1>
//       <spam>Go Back Boy GBB as short, here </spam><a href="/">GO</a>
//       `,
//     );
//   }
// });
// server.listen(PORT);

// const http = require("http");

// const PORT = 5000;
// const server = http.createServer((req, res) => {
//   console.log(req.url);
//   if (req.url == "/") {
//     res.end("Welcome to our page, make it your place");
//   } else if (req.url == "/about") {
//     for (let i = 0; i < 1000; i++) {
//       for (let j = 0; j < 1000; j++) {
//         console.log(i, j);
//       }
//     }
//     thisN();
//     res.end("here is our brief history");
//   }
// });
// server.listen(PORT);

// const { readFile, writeFile } = require("fs").promises;
// const util = require("util");
// const readFilePromise = util.promisify(readFile);
// const writeFilePromise = util.promisify(writeFile);
// console.log("first");

// const readText = (path) => {
//   return new Promise((resolve, reject) => {
//     readFile(path, "utf8", (err, result) => {
//       if (err) reject(err);
//       resolve(result);
//       console.log("second");
//     });
//   });
// };

// readText("./src/first.txt")
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// console.log("third");

// const start = async () => {
//   try {
//     const first = await readFile("./src/first.txt");
//     const second = await readFile("./src/second.txt");
//     await writeFile("./src/result-async-await.txt", `${first}\n${second}`);
//   } catch (err) {
//     console.log(err);
//   }
// };
// start();

// const EventEmitter = require("events");
// const customEmitter = new EventEmitter();

// customEmitter.on("response", () => {
//   console.log("data recieved");
// });
// customEmitter.on("response", (name, name2) => {
//   console.log(`so ${name} and ${name2}`);
// });
// customEmitter.emit("response", "jhon", "peter");

// const http = require("http");
// const server = http.createServer();
// server.on("request", (req, res) => {
//   res.end("Welcome");
// });
// server.listen(5000);

// const { writeFile } = require("fs").promises;
// for (let i = 0; i < 100000; i++) {
//   writeFile("./src/big-hello-world.txt", `hello world ${i}\n`, { flag: "a" });
// }

// const { createReadStream } = require("fs");

// const stream = createReadStream("./src/big-hello-world.txt", {
//   encoding: "utf8",
//   highWaterMark: 1000000,
// });
// stream.on("data", (result) => {
//   console.log(result.length);
// });
// stream.on("error", (err) => {
//   console.log(err.message);
// });

// const http = require("http");
// const { readFileSync, createReadStream } = require("fs");

// // const text = readFileSync("./src/big-hello-world.txt", "utf8");
// const server = http.createServer();

// server.on("request", (req, res) => {
//   const stream = createReadStream("./src/big-hello-world.txt", {
//     encoding: "utf8",
//   });
//   stream.on("open", () => {
//     stream.pipe(res);
//   });
//   stream.on("error", (err) => {
//     res.end(String(err));
//   });
//   // res.end(text);
// });

// server.listen(5000);

// const http = require("http");
// const { readFileSync } = require("fs");

// const server = http.createServer();
// const homePage = readFileSync("./navbar-app/index.html");
// const styles = readFileSync("./navbar-app/styles.css");
// const browserJs = readFileSync("./navbar-app/browser-app.js");
// const logo = readFileSync("./navbar-app/logo.svg");

// server.on("request", (req, res) => {
//   console.log(req.url);
//   if (req.url == "/") {
//     res.writeHead(200, { "content-type": "text/html" });
//     res.end(homePage);
//   } else if (req.url == "/styles.css") {
//     res.writeHead(200, { "content-type": "text/css" });
//     res.end(styles);
//   } else if (req.url == "/browser-app.js") {
//     res.writeHead(200, { "content-type": "text/js" });
//     res.end(browserJs);
//   } else if (req.url == "/logo.svg") {
//     res.writeHead(200, { "content-type": "image/svg+xml" });
//     res.end(logo);
//   }
// });

// server.listen(3000);

// const app = require("express")();
// app.listen(3000, () => console.log("server is listening on port 3000"));
// app.get("/", (req, res) => {
//   res.send("Home Page");
// });
// app.get("/about", (req, res) => {
//   res.send("About Page");
// });
// app.all("/{*splat}", (req, res) => {
//   if (req.method == "GET")
//     res.status(404).send("<h1>Resource Not Fount, 404 bud</h1>");
// });

// const express = require("express");
// const app = express();
// const path = require("path");

// app.use(express.static("./public"));
// // app.get("/", (req, res) => {
// //   res.status(200).sendFile(path.resolve(__dirname, "./navbar-app/index.html"));
// // });
// app.all("/{*splat}", (req, res) => {
//   res.status(404).send("Not Found");
// });

// app.listen(3000);

// const express = require("express");
// const PORT = 3000;
// const app = express();
// const { products } = require("./data");

// app.get("/", (req, res) => {
//   res.send("<h1> Home Page</h1><a href='/api/products'>Products</a>");
// });

// app.get("/api/v1/products", (req, res) => {
//   const briefProducts = products.map((product) => {
//     const { id, name, image, price } = product;
//     return { id, name, image, price };
//   });
//   let query = req.query.query;

//   if (!query) {
//     return res.json(briefProducts);
//   }
//   const resultProducts = briefProducts.filter((product) =>
//     product.name.toLowerCase().includes(query),
//   );
//   console.log(resultProducts);

//   if (resultProducts.length >= 1) res.json(resultProducts);
//   if (resultProducts.length < 1) {
//     res.json({ success: true, data: [] });
//   }
// });

// app.get("/api/products/:id", (req, res) => {
//   const productId = req.params.id;
//   const singleProduct = products.find((product) => product.id == productId);
//   if (!singleProduct)
//     return res.status(404).send("<h2>Product does not exist</h2>");
//   res.json(singleProduct);
// });

// app.all("/{*splat}", (req, res) => res.status(404).send("<h2>Not Foumd</h2>"));

// app.listen(PORT, () => {
//   console.log(`server listening on port ${PORT}...`);
// });

// const express = require("express");
// const logger = require("./logger");
// const morgan = require("morgan");
// const authorize = require("./authorize");
// const PORT = 3000;
// const app = express();
// // req => middleware => res

// // app.use([authorize, logger]);
// app.use(morgan("tiny"));
// app.get("/", (req, res) => {
//   res.send("Home");
// });
// app.get("/about", (req, res) => {
//   res.send("About");
//   console.log(req.user);
// });
// app.get("/api/products", (req, res) => {
//   res.send("products");
// });
// app.get("/api/items", (req, res) => {
//   res.send("items");
// });

// app.listen(PORT, () => {
//   console.log(`server listening on port ${PORT}...`);
// });

const express = require("express");
const morgan = require("morgan");
const PORT = 3000;
const people = require("./routes/people");
const auth = require("./routes/auth");
const app = express();
app.use(morgan("tiny"));
app.use(express.static("./methods-public"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use("/api/people", people);
app.use("/login", auth);

app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}...`);
});
