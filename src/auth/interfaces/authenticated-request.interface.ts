import { Request } from "express";
import { CurrentUser } from "./current-user.interface.js"

export interface AuthenticatedRequest extends Request {
    user?: CurrentUser;
    token?: string;
}