import usersJson from "./users.json";

export type Role =
  | "admin"
  | "citizen"
  | "employee";

export interface User {
  username: string;
  password: string;
}

const REQUIRED_ROLES: Role[] = [
  "admin",
  "citizen",
  "employee",
];

export function loadUsers(): Record<Role, User> {
  const users = usersJson as Partial<
    Record<Role, User>
  >;

  for (const role of REQUIRED_ROLES) {
    if (!users[role]) {
      throw new Error(
        `Missing required role '${role}' in users.json`
      );
    }
  }

  return users as Record<Role, User>;
}