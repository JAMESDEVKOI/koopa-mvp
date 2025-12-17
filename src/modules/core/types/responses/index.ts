import { TRoles } from "../../constants";

export type ResponseAPI<T> = { data: T; message?: string };

export type userSignInResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    avatar?: string | null;
    role: TRoles;
    createdAt?: Date;
  };
};
