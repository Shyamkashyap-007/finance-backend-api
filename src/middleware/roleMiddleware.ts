import { Request, Response, NextFunction } from "express";

// Extend Request type to include user
interface AuthRequest extends Request {
  user?: any;
}

export const authorizeRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    // Check if user exists
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized: No user found"
      });
    }

    // Check if role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: insufficient permissions"
      });
    }

    next();
  };
};