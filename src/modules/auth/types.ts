import { User } from "@shared/store/useAuthStore";
import { Farm } from "@modules/farm/types";

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    farm?: Farm;
    accessToken: string;
    refreshToken: string;
  };
}

export interface MessageResponse {
  success: boolean;
  data: { message: string; emailVerified?: boolean };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  password: string;
  /** "Start a new farm": the new farm's name (you become its owner). */
  farmName?: string;
  /** "Join a farm": the code your farm gave you (you join as a client). */
  joinCode?: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface VerifyEmailPayload {
  token: string;
  email?: string;
}
