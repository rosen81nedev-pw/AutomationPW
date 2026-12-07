import { describe, test, expect } from 'vitest';
import {
  formatId,
  calculateSla,
  isOverdue,
  validateTitle,
  checkCategory,
  createSummary
} from './request-utils';

describe('formatId', () => {
  test('should return the ID with the ID prefix', () => {
    // Arrange
    const id = 123;

    // Act
    const result = formatId(id);

    // Assert
    expect(result).toBe('ID-123');
  });

  test('should return the ID with zero value', () => {
    // Arrange
    const id = 0;

    // Act
    const result = formatId(id);

    // Assert
    expect(result).toBe('ID-0');
  });
});

describe('calculateSla', () => {
  test('should add the given number of hours to the date', () => {
    // Arrange
    const createdDate = new Date('2024-01-01T10:00:00');
    const hours = 5;

    // Act
    const result = calculateSla(createdDate, hours);

    // Assert
    expect(result.getHours()).toBe(15);
  });

  test('should return the same date when zero hours are added', () => {
    // Arrange
    const createdDate = new Date('2024-01-01T10:00:00');

    // Act
    const result = calculateSla(createdDate, 0);

    // Assert
    expect(result.getTime()).toBe(createdDate.getTime());
  });

  test('should subtract hours when a negative value is provided', () => {
    // Arrange
    const createdDate = new Date('2024-01-01T10:00:00');

    // Act
    const result = calculateSla(createdDate, -2);

    // Assert
    expect(result.getHours()).toBe(8);
  });
});

describe('isOverdue', () => {
  test('should return true when the due date is in the past', () => {
    // Arrange
    const dueDate = new Date(Date.now() - 10000);

    // Act
    const result = isOverdue(dueDate);

    // Assert
    expect(result).toBe(true);
  });

  test('should return false when the due date is in the future', () => {
    // Arrange
    const dueDate = new Date(Date.now() + 10000);

    // Act
    const result = isOverdue(dueDate);

    // Assert
    expect(result).toBe(false);
  });
});

describe('validateTitle', () => {
  test.each([
    'Valid Title',
    '12345',
    'This is a valid title'
  ])('should return true for a valid title "%s"', (title) => {
    // Arrange

    // Act
    const result = validateTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test.each([
    '',
    'abc',
    'abcd'
  ])('should return false for an invalid title "%s"', (title) => {
    // Arrange

    // Act
    const result = validateTitle(title);

    // Assert
    expect(result).toBe(false);
  });

  test('should ignore whitespace around the title', () => {
    // Arrange
    const title = '     Valid Title     ';

    // Act
    const result = validateTitle(title);

    // Assert
    expect(result).toBe(true);
  });

  test('should return false when the title exceeds one hundred characters', () => {
    // Arrange
    const title = 'a'.repeat(101);

    // Act
    const result = validateTitle(title);

    // Assert
    expect(result).toBe(false);
  });
});

describe('checkCategory', () => {
  test.each([
    'Bug',
    'Feature',
    'Task',
    'Support'
  ])('should return true for allowed category "%s"', (category) => {
    // Arrange

    // Act
    const result = checkCategory(category);

    // Assert
    expect(result).toBe(true);
  });

  test.each([
    'Testing',
    'Admin',
    '',
    'bug'
  ])('should return false for unsupported category "%s"', (category) => {
    // Arrange

    // Act
    const result = checkCategory(category);

    // Assert
    expect(result).toBe(false);
  });
});

describe('createSummary', () => {
  test('should combine category and title into a summary', () => {
    // Arrange
    const title = 'Login issue';
    const category = 'Bug';

    // Act
    const result = createSummary(title, category);

    // Assert
    expect(result).toBe('Bug: Login issue');
  });

  test('should create summary with an empty title', () => {
    // Arrange
    const title = '';
    const category = 'Task';

    // Act
    const result = createSummary(title, category);

    // Assert
    expect(result).toBe('Task: ');
  });
});