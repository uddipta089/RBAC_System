import URL from "url";
import db from "../models/index.js";
import { type } from "os";

const { Role, User } = db;
export const handleUserRoutes = async (req, res) => {
  const { method, url, body } = req;
  const { pathname, query } = URL.parse(url, true);

  /// create
  if (method === "POST" && pathname === "/api/users") {
    const { email, role } = body;

    if (!email || !role) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({
          message: "Email and user role  is required",
        })
      );
    }

    const requiredRole = await Role.findOne({
      type: role,
    });

    if (!requiredRole) {
      res.statusCode = 400;
      return res.end(
        JSON.stringify({
          message: "Role does not exist",
        })
      );
    }

    const user = await User.create({
      email,
      role: requiredRole?._id,
    });

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "User created successfully",
        user,
      })
    );
  }

  //fetch all roles
  if (method === "GET" && pathname === "/api/users") {
    const users = await User.find();

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "Users fetched successfullly",
        users,
      })
    );
  }

  // fetch particluar role
  if (method === "POST" && pathname === "/api/user-details") {
    const { id } = body;
    const users = await User.findById(id);

    res.statusCode = 201;
    return res.end(
      JSON.stringify({
        message: "User fetched successfullly",
        users,
      })
    );
  }
};
