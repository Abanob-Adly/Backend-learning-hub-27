import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyToken } from "../utils/token";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: read "Authorization: Bearer <token>" header
  const authHeader = req.headers.authorization;
  // TODO: no header -> 401 { message: "No token provided" }
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  // TODO: verify the token; invalid/expired -> 401
  const token = authHeader.split(" ")[1];
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
  // TODO: attach decoded payload to req.user, then next()
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    const user = req.user as TokenPayload | undefined;
    if (!user || user.role !== role) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
    // TODO: otherwise next()
    next();
  };
};
