import {describe, test, expect, beforeEach} from 'vitest';
import { Repository } from "../repository/repository";

interface TestEntity {
  id: number;
  name: string;
}

describe("Repository", () => {
  let repository: Repository<TestEntity>;

  beforeEach(() => {
    repository = new Repository<TestEntity>();
  });

  test("should save an item", () => {
    const item = {
      id: 1,
      name: "John",
    };

    repository.save(item);

    expect(repository.get(1)).toEqual(item);
  });

  test("should return undefined for missing item", () => {
    expect(repository.get(999)).toBeUndefined();
  });

  test("should update an item", () => {
    repository.save({
      id: 1,
      name: "John",
    });

    const updated = repository.update(1, {
      name: "Alice",
    });

    expect(updated).toEqual({
      id: 1,
      name: "Alice",
    });

    expect(repository.get(1)).toEqual({
      id: 1,
      name: "Alice",
    });
  });

  test("should throw when updating missing item", () => {
    expect(() =>
      repository.update(1, {
        name: "Alice",
      })
    ).toThrow("Item with id 1 not found");
  });

  test("should delete item", () => {
    repository.save({
      id: 1,
      name: "John",
    });

    const deleted = repository.delete(1);

    expect(deleted).toBe(true);
    expect(repository.get(1)).toBeUndefined();
  });
});