import {describe, test, expect} from 'vitest';
import { loadUsers } from "../data/users";

describe("loadUsers", () => {
  test("should load all required roles", () => {
    const users = loadUsers();

    expect(users.admin).toBeDefined();
    expect(users.citizen).toBeDefined();
    expect(users.employee).toBeDefined();
  });
});