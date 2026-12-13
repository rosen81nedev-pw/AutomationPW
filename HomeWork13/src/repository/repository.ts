export class Repository<T extends { id: number }> {
  private readonly items = new Map<number, T>();

  save(item: T): T {
    this.items.set(item.id, item);

    return item;
  }

  get(id: number): T | undefined {
    return this.items.get(id);
  }

  update(
    id: number,
    changes: Partial<T>
  ): T {
    const existing = this.items.get(id);

    if (!existing) {
      throw new Error(
        `Item with id ${id} not found`
      );
    }

    const updated = {
      ...existing,
      ...changes,
    };

    this.items.set(id, updated);

    return updated;
  }

  delete(id: number): boolean {
    return this.items.delete(id);
  }
}