import {  RequestState, Action } from "./request";

import {
  InReviewRequest,
  WaitingForInfoRequest,
  ResolvedRequest,
  RejectedRequest,
} from "./classes";

export function transition(
  state: RequestState,
  action: Action
): RequestState {
  switch (state.state) {
    case "Submitted":
      switch (action.type) {
        case "ASSIGN":
          return new InReviewRequest(
            state.id,
            action.assignee
          );

        case "REJECT":
          return new RejectedRequest(
            state.id,
            action.reason
          );

        default:
          throw new Error(
            `Invalid transition from Submitted using ${action.type}`
          );
      }

    case "InReview":
      switch (action.type) {
        case "REQUEST_INFO":
          return new WaitingForInfoRequest(
            state.id,
            action.question
          );

        case "RESOLVE":
          return new ResolvedRequest(
            state.id,
            action.resolution
          );

        case "REJECT":
          return new RejectedRequest(
            state.id,
            action.reason
          );

        default:
          throw new Error(
            `Invalid transition from InReview using ${action.type}`
          );
      }

    case "WaitingForInfo":
      switch (action.type) {
        case "PROVIDE_INFO":
          return new InReviewRequest(
            state.id,
            "Unassigned"
          );

        default:
          throw new Error(
            `Invalid transition from WaitingForInfo using ${action.type}`
          );
      }

    case "Resolved":
    case "Rejected":
      throw new Error(
        `No transitions allowed from terminal state ${state.state}`
      );

    default:
      throw new Error("Unknown state");
  }
}