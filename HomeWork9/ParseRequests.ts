// Write parseRequests.ts: read a JSON file with 10 requests (3 of them broken), 
// parse it, validate every request and print which ones are invalid and why
//  Use custom error classes for at least two kinds of problems

import * as fs from "fs";

class MissingFieldError extends Error {
  constructor(field: string) {
    super(`${field} is missing`);
    this.name = "MissingFieldError";
  }
}

class InvalidTypeError extends Error {
  constructor(field: string, expectedType: string) {
    super(`${field} should be ${expectedType}`);
    this.name = "InvalidTypeError";
  }
}

interface Request {
  id: unknown;
  userId: unknown;
  method?: unknown;
  endpoint?: unknown;
}

try {
  const fileContent = fs.readFileSync("requests.json", "utf8");
  const requests: Request[] = JSON.parse(fileContent);

  requests.forEach((request: Request, index: number) => {
    const errors: Error[] = [];

    if (request.id === undefined) {
      errors.push(new MissingFieldError("id"));
    } else if (typeof request.id !== "number") {
      errors.push(new InvalidTypeError("id", "number"));
    }

    if (request.userId === undefined) {
      errors.push(new MissingFieldError("userId"));
    } else if (typeof request.userId !== "number") {
      errors.push(new InvalidTypeError("userId", "number"));
    }

    if (request.method === undefined) {
      errors.push(new MissingFieldError("method"));
    } else if (typeof request.method !== "string") {
      errors.push(new InvalidTypeError("method", "string"));
    }

    if (request.endpoint === undefined) {
      errors.push(new MissingFieldError("endpoint"));
    } else if (typeof request.endpoint !== "string") {
      errors.push(new InvalidTypeError("endpoint", "string"));
    }

    if (errors.length === 0) {
      console.log(`Request ${index + 1}: Valid`);
    } else {
      console.log(`Request ${index + 1}: Invalid`);

      errors.forEach((error) => {
        console.log(`- ${error.message}`);
      });
    }

    console.log();
  });
} catch (error) {
  console.log("Failed to read or parse JSON file.");

  if (error instanceof Error) {
    console.log(error.message);
  }
}