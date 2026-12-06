import { createServer } from "http";
import next from "next";

// ⚠️ Hardcoded to match the CWP Nginx reverse proxy config.
// CWP injects PORT=50000, but the Nginx config for
// dashboard.love-agency.com points to 127.0.0.1:50002.
// Since the .conf file is root-owned and can't be edited,
// we force the app to listen on 50002 instead.
const port = 50002;
const hostname = "127.0.0.1";

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("CWP PORT:", process.env.PORT);
console.log("Forced dashboard port:", port);

const app = next({
  dev: false,
  hostname,
  port,
});
const handle = app.getRequestHandler();

console.log("Preparing Next.js...");

app
  .prepare()
  .then(() => {
    console.log("Next.js prepared successfully");

    const server = createServer((request, response) => {
      handle(request, response);
    });

    server.once("error", (error) => {
      console.log("Dashboard startup error:", error);
      process.exit(1);
    });

    server.listen(port, hostname, () => {
      console.log(`Dashboard ready at http://${hostname}:${port}`);
    });
  })
  .catch((error) => {
    console.log("Next.js preparation failed:", error);
    process.exit(1);
  });
