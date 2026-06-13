import Http from "http";
import { handleIncomingBody } from "./helper/index.js";
import { initialiseDatabase } from "./config/index.js";
import { handleRoleRoutes } from "./routes/role.route.js";
import { handleUserRoutes } from "./routes/user.route.js";

initialiseDatabase();
const server = Http.createServer(async (req, res) => {
  res.setHeader("content-Type", "application/json");

  await handleIncomingBody(req, res);
  handleRoleRoutes(req, res);
  handleUserRoutes(req, res);
});

server.listen(8000, async () => {
  console.log("server is running on port 8000");
});
