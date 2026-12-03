import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model";
import { generateToken } from "../utils/token";
export const register = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    // TODO: read name, email, password from req.body
    const { name, email, password } = req.body;
    // TODO: missing fields -> 400
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    // TODO: email already exists -> 400
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: "Email already exists" });
    }
    // TODO: hash password with bcrypt (10 rounds)
    const hashedPassword = await bcrypt.hash(password, 10);
    // TODO: User.create(...)
    await User.create({ name, email, hashedPassword });
    // TODO: 201 { message: "User registered successfully" }
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    // TODO: wrap in try/catch -> 500
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    // TODO: read email, password from req.body
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    // TODO: find user by email; not found -> 401 "Invalid credentials"
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    // TODO: generateToken({ id, email, role })
    const token = generateToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });
    // TODO: 200 { token }
    return res.status(200).json({ token });
    // TODO: wrap in try/catch -> 500
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
