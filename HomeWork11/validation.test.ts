import { describe, test, expect } from 'vitest';
import { toRequest, validateAll } from './validation';

describe('toRequest', () => {
  test('should return a valid service request object', () => {
    // Arrange
    const request = {
      id: 1,
      title: 'Fix login page',
      priority: 3,
      status: 'Submitted',
      hoursOpen: 5
    };

    // Act
    const result = toRequest(request);

    // Assert
    expect(result).toEqual(request);
  });

  test('should throw an error when the value is not an object', () => {
    // Arrange
    const value = null;

    // Act & Assert
    expect(() => toRequest(value)).toThrow('Must be an object');
  });

  test('should throw an error when the id is not a number', () => {
    // Arrange
    const request = {
      id: '1',
      title: 'Fix login page',
      priority: 3,
      status: 'Submitted',
      hoursOpen: 5
    };

    // Act & Assert
    expect(() => toRequest(request)).toThrow();
  });

  test('should throw an error when the title has fewer than five characters', () => {
    // Arrange
    const request = {
      id: 1,
      title: 'Test',
      priority: 3,
      status: 'Submitted',
      hoursOpen: 5
    };

    // Act & Assert
    expect(() => toRequest(request)).toThrow(
      'At least 5 characters'
    );
  });

  test.each([0, 6, 7])(
    'should throw an error when priority equals %i',
    (priority) => {
      // Arrange
      const request = {
        id: 1,
        title: 'Valid title',
        priority,
        status: 'Submitted',
        hoursOpen: 5
      };

      // Act & Assert
      expect(() => toRequest(request)).toThrow(
        'Priority not in range 1-5'
      );
    }
  );

  test.each([
    'Closed',
    'Pending',
    'Cancelled'
  ])(
    'should throw an error when status equals "%s"',
    (status) => {
      // Arrange
      const request = {
        id: 1,
        title: 'Valid title',
        priority: 3,
        status,
        hoursOpen: 5
      };

      // Act & Assert
      expect(() => toRequest(request)).toThrow(
        'Status is not within expected values.'
      );
    }
  );

  test('should throw an error when hours open is negative', () => {
    // Arrange
    const request = {
      id: 1,
      title: 'Valid title',
      priority: 3,
      status: 'Submitted',
      hoursOpen: -1
    };

    // Act & Assert
    expect(() => toRequest(request)).toThrow(
      'Cannot have negative hours open.'
    );
  });

  test.each([
    'Submitted',
    'In Review',
    'Resolved'
  ])(
    'should accept the valid status "%s"',
    (status) => {
      // Arrange
      const request = {
        id: 1,
        title: 'Valid title',
        priority: 3,
        status,
        hoursOpen: 1
      };

      // Act
      const result = toRequest(request);

      // Assert
      expect(result.status).toBe(status);
    }
  );
});

describe('validateAll', () => {
  test('should separate valid and invalid requests', () => {
    // Arrange
    const values = [
      {
        id: 1,
        title: 'Valid title',
        priority: 3,
        status: 'Submitted',
        hoursOpen: 1
      },
      {
        id: 'abc',
        title: 'Invalid title',
        priority: 3,
        status: 'Submitted',
        hoursOpen: 1
      }
    ];

    // Act
    const result = validateAll(values);

    // Assert
    expect(result.validValues).toHaveLength(1);
    expect(result.invalidValues).toHaveLength(1);
  });

  test('should return all requests as valid when every request is valid', () => {
    // Arrange
    const values = [
      {
        id: 1,
        title: 'Valid title one',
        priority: 2,
        status: 'Submitted',
        hoursOpen: 0
      },
      {
        id: 2,
        title: 'Valid title two',
        priority: 5,
        status: 'Resolved',
        hoursOpen: 10
      }
    ];

    // Act
    const result = validateAll(values);

    // Assert
    expect(result.validValues).toHaveLength(2);
    expect(result.invalidValues).toHaveLength(0);
  });

  test('should return all requests as invalid when every request is invalid', () => {
    // Arrange
    const values = [
      null,
      {
        id: 'abc'
      }
    ];

    // Act
    const result = validateAll(values);

    // Assert
    expect(result.validValues).toHaveLength(0);
    expect(result.invalidValues).toHaveLength(2);
  });
});