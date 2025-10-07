const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("questions.json"); // ✅ must match the actual file name
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Fake API running on port ${PORT}`);
});
