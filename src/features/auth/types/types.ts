export type TLoginPayload = {
  username: string;
  password: string;
  expiresInMins?: number;
};

export type TLoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export type TUserPayload = {
  token: string;
  refreshToken: string;
};

export type TTokens = {
  accessToken: string;
  refreshToken: string;
};
