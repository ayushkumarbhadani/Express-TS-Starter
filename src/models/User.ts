import { HydratedDocument, model, Schema } from "mongoose";
import { UserRole } from "../types/user.types";

export interface IUser {
  firstName: string;
  lastName: string;

  email: string;
  password: string;

  role: UserRole;

  isBlocked: boolean;

  sessions: {
    refreshToken: string;
    createdAt: Date;
  }[];

  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    sessions: [
      {
        refreshToken: {
          type: String,
          required: true,
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export type UserDocument = HydratedDocument<IUser>;
export const User = model<IUser>("User", userSchema);
