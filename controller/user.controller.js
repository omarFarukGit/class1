import { users } from "../models/user.model.js";

export const getAllUser = (req, res) => {
  res.status(200).json({
    success: true,
    message: "get all users",
    data: users,
  });
};
