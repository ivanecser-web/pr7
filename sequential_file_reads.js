const http = require("http");
const fs = require("fs");

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/sequential") {
    const start = Date.now();

    // read a.txt
    fs.readFile("a.txt", "utf8", (err, aData) => {
      if (err) {
        res.writeHead(500, {
          "Content-Type": "application/json",
        });

        return res.end(
          JSON.stringify({
            error: "Cannot read a.txt",
          }),
        );
      }

      // read b.txt
      fs.readFile("b.txt", "utf8", (err, bData) => {
        if (err) {
          res.writeHead(500, {
            "Content-Type": "application/json",
          });

          return res.end(
            JSON.stringify({
              error: "Cannot read b.txt",
            }),
          );
        }

        // read c.txt
        fs.readFile("c.txt", "utf8", (err, cData) => {
          if (err) {
            res.writeHead(500, {
              "Content-Type": "application/json",
            });

            return res.end(
              JSON.stringify({
                error: "Cannot read c.txt",
              }),
            );
          }

          const elapsedMs = Date.now() - start;

          const combined = aData.trim() + bData.trim() + cData.trim();

          res.writeHead(200, {
            "Content-Type": "application/json",
          });

          res.end(
            JSON.stringify({
              combined,
              elapsedMs,
            }),
          );
        });
      });
    });

    return;
  }

  // errors
  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      error: "Not found",
    }),
  );
});

server.listen(port);
