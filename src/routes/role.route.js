import URL from "url";
import db from "../models/index.js";

const { Role } = db;
export const handleRoleRoutes = async (req, res) => {
  const { method, url, body } = req;
  const { pathname, query } = URL.parse(url, true);

  /// create
  if (method === "POST" && pathname === "/api/role") {
    const { type, permissions = {} } = body;

    if (!type) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({
          message: "Role Type is required",
        })
      );
    }

    const role = await Role.create({
      type,
      permissions,
    });

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "Role created successfullly",
        role,
      })
    );
  }

  //fetch all roles
  if (method === "GET" && pathname === "/api/role") {
    const roles = await Role.find();

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "Role fetched successfullly",
        roles,
      })
    );
  }

  // fetch particluar role
  if (method === "POST" && pathname === "/api/role-details") {
    const { id } = body;
    const roles = await Role.findById(id);

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "Role fetched successfullly",
        roles,
      })
    );
  }
};
