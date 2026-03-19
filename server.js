import { resolveNaptr } from "dns";
import http from "http";

const requestListener = (request, response) => {
  const { url, method } = request;

  response.setHeader("Content-Type", "application/json");
  response.setHeader("Powered-By", "Node.js");

  // routing
  if (url === "/") {
    // method
    if (method === "GET") {
      response.statusCode = 200;
      // response.end("<h1>Ini adalah homepage</h1>");
      response.end(
        JSON.stringify({
          message: "Ini adalah halaman homepage",
        }),
      );
    } else {
      response.statusCode = 400;
      // response.end(
      //   `<h1>Halaman tidak dapat diakses dengan ${method} request</h1>`,
      // );
      response.end(
        JSON.stringify({
          message: `Halaman tidak dapat diakses dengan ${method} request.`,
        }),
      );
    }
  } else if (url === "/about") {
    if (method === "GET") {
      response.statusCode = 200;
      // response.end("<h1>Halo! Ini halaman about.</h1>");
      response.end(
        JSON.stringify({
          message: "Halo! Ini adalah halaman about.",
        }),
      );
    } else if (method === "POST") {
      // body request
      let body = [];

      request.on("data", (chunk) => {
        body.push(chunk);
      });

      request.on("end", () => {
        body = Buffer.concat(body).toString();
        // console.log(body);
        const parseData = JSON.parse(body);
        const { name } = parseData;

        response.statusCode = 200;
        // response.end(`<h1>Hai, ${name}</h1>`);
        response.end(
          JSON.stringify({
            message: `Selamant datang ${name} di website kami`,
          }),
        );
      });
    } else {
      response.statusCode = 400;
      // response.end(
      //   `<h1>Halaman tidak dapat diakses dengan ${method} request</h1>`,
      // );
      response.end(
        JSON.stringify({
          message: `Halaman tidak dapat diakses dengan ${method} request`,
        }),
      );
    }
  } else {
    response.statusCode = 404;
    // response.end("<h1>Halaman tidak ditemukan.</h1>");
    response.end(
      JSON.stringify({
        message: "Halaman tidak ditemukan.",
      }),
    );
  }

  // if (method === "GET") {
  //   response.end("<h1>GET HTTP Server</h1>");
  // }

  // if (method === "POST") {
  //   // cara request body nodejs
  //   let body = [];

  //   request.on("data", (chunk) => {
  //     body.push(chunk);
  //   });

  //   request.on("end", () => {
  //     body = Buffer.concat(body).toString();
  //     const { name } = JSON.parse(body);
  //     response.end(`<h1>Hai, ${name}</h1>`);
  //   });
  // }

  // if (method === "PUT") {
  //   response.end("<h1>PUT HTTP Server</h1>");
  // }

  // if (method === "DELETE") {
  //   response.end("<h1>DELETE HTTP Server</h1>");
  // }
};

const server = http.createServer(requestListener);
const port = 5000;
const host = "localhost";

server.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});
