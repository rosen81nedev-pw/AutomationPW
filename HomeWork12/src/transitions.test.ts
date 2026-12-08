import { describe, test, expect } from 'vitest';
import { transition } from "./transition";
import { SubmittedRequest } from "./classes";

describe("Request lifecycle transitions", () => {
  test("Submitted -> InReview", () => {
    const state = new SubmittedRequest("1");

    const next = transition(state, {
      type: "ASSIGN",
      assignee: "John",
    });

    expect(next.state).toBe("InReview");
  });

  test("Submitted -> Rejected", () => {
    const state = new SubmittedRequest("1");

    const next = transition(state, {
      type: "REJECT",
      reason: "Invalid request",
    });

    expect(next.state).toBe("Rejected");
  });

  test("InReview -> WaitingForInfo", () => {
    const state = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const next = transition(state, {
      type: "REQUEST_INFO",
      question: "Need more details",
    });

    expect(next.state).toBe("WaitingForInfo");
  });

  test("WaitingForInfo -> InReview", () => {
    const review = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const waiting = transition(review, {
      type: "REQUEST_INFO",
      question: "Need screenshot",
    });

    const next = transition(waiting, {
      type: "PROVIDE_INFO",
    });

    expect(next.state).toBe("InReview");
  });

  test("InReview -> Resolved", () => {
    const review = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const next = transition(review, {
      type: "RESOLVE",
      resolution: "Issue fixed",
    });

    expect(next.state).toBe("Resolved");
  });

  test("InReview -> Rejected", () => {
    const review = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const next = transition(review, {
      type: "REJECT",
      reason: "Out of scope",
    });

    expect(next.state).toBe("Rejected");
  });

  // Invalid transitions

  test("Invalid: Submitted -> Resolve", () => {
    expect(() =>
      transition(new SubmittedRequest("1"), {
        type: "RESOLVE",
        resolution: "Done",
      })
    ).toThrow();
  });

  test("Invalid: Submitted -> RequestInfo", () => {
    expect(() =>
      transition(new SubmittedRequest("1"), {
        type: "REQUEST_INFO",
        question: "Need details",
      })
    ).toThrow();
  });

  test("Invalid: WaitingForInfo -> Resolve", () => {
    const review = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const waiting = transition(review, {
      type: "REQUEST_INFO",
      question: "Need logs",
    });

    expect(() =>
      transition(waiting, {
        type: "RESOLVE",
        resolution: "Done",
      })
    ).toThrow();
  });

  test("Invalid: Resolved -> Assign", () => {
    const review = transition(
      new SubmittedRequest("1"),
      {
        type: "ASSIGN",
        assignee: "John",
      }
    );

    const resolved = transition(review, {
      type: "RESOLVE",
      resolution: "Fixed",
    });

    expect(() =>
      transition(resolved, {
        type: "ASSIGN",
        assignee: "Mike",
      })
    ).toThrow();
  });

  test("Invalid: Rejected -> Assign", () => {
    const rejected = transition(
      new SubmittedRequest("1"),
      {
        type: "REJECT",
        reason: "Not valid",
      }
    );

    expect(() =>
      transition(rejected, {
        type: "ASSIGN",
        assignee: "Mike",
      })
    ).toThrow();
  });
});