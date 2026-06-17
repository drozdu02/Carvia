export interface UserProfile {
  name: string;
  email: string;
  accountStatus: "verified" | "unverified";
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
}
