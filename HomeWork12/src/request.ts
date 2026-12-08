// Base interface
interface RequestStateBase {
  id: string;
  state: string;
}

// State interfaces (discriminated union)

export interface Submitted extends RequestStateBase {
  state: "Submitted";
}

export interface InReview extends RequestStateBase {
  state: "InReview";
  assignee: string;
}

export interface WaitingForInfo extends RequestStateBase {
  state: "WaitingForInfo";
  question: string;
}

export interface Resolved extends RequestStateBase {
  state: "Resolved";
  resolution: string;
}

export interface Rejected extends RequestStateBase {
  state: "Rejected";
  reason: string;
}

// Union type
export type RequestState =
  | Submitted
  | InReview
  | WaitingForInfo
  | Resolved
  | Rejected;

// Type composition for actions

interface ActionBase {
  type: string;
}

export type AssignAction = ActionBase & {
  type: "ASSIGN";
  assignee: string;
};

export type RequestInfoAction = ActionBase & {
  type: "REQUEST_INFO";
  question: string;
};

export type ProvideInfoAction = ActionBase & {
  type: "PROVIDE_INFO";
};

export type ResolveAction = ActionBase & {
  type: "RESOLVE";
  resolution: string;
};

export type RejectAction = ActionBase & {
  type: "REJECT";
  reason: string;
};

export type Action =
  | AssignAction
  | RequestInfoAction
  | ProvideInfoAction
  | ResolveAction
  | RejectAction;