// 1. Format ID
export function formatId(id: number): string {
  return "ID-" + id;
}

// 2. Calculate SLA date
export function calculateSla(createdDate: Date, hours: number): Date {
  const result = new Date(createdDate);

  result.setHours(result.getHours() + hours);

  return result;
}

// 3. Check if task is overdue
export function isOverdue(dueDate: Date): boolean {
  const today = new Date();

  return today > dueDate;
}

// 4. Validate title (5-100 characters)
export function validateTitle(title: string): boolean {
  const length = title.trim().length;

  if (length >= 5 && length <= 100) {
    return true;
  }

  return false;
}

// 5. Check category
export function checkCategory(category: string): boolean {
  const allowedCategories: string[] = [
    "Bug",
    "Feature",
    "Task",
    "Support"
  ];

  return allowedCategories.includes(category);
}

// 6. Create summary text
export function createSummary(
  title: string,
  category: string
): string {
  return category + ": " + title;
}
