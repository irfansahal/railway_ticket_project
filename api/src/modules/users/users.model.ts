import type { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export const ROLES = ["PASSENGER", "OPERATOR", "ADMIN"] as const;

export type Role = (typeof ROLES)[number];


export interface UserDocument {
  _id: ObjectId;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export const userCollection = db.collection<UserDocument>("user")