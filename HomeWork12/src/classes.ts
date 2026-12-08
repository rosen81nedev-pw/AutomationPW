import {
  Submitted,
  InReview,
  WaitingForInfo,
  Resolved,
  Rejected,
} from "./request";

export abstract class RequestStateModel {
  constructor(public id: string) {}
}

export class SubmittedRequest
  extends RequestStateModel
  implements Submitted
{
  state: "Submitted" = "Submitted";
}

export class InReviewRequest
  extends RequestStateModel
  implements InReview
{
  state: "InReview" = "InReview";

  constructor(id: string, public assignee: string) {
    super(id);
  }
}

export class WaitingForInfoRequest
  extends RequestStateModel
  implements WaitingForInfo
{
  state: "WaitingForInfo" = "WaitingForInfo";

  constructor(id: string, public question: string) {
    super(id);
  }
}

export class ResolvedRequest
  extends RequestStateModel
  implements Resolved
{
  state: "Resolved" = "Resolved";

  constructor(id: string, public resolution: string) {
    super(id);
  }
}

export class RejectedRequest
  extends RequestStateModel
  implements Rejected
{
  state: "Rejected" = "Rejected";

  constructor(id: string, public reason: string) {
    super(id);
  }
}