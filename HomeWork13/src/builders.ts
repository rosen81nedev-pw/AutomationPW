import { Attachment, Citizen, ServiceRequest } from "./types";

let citizenCounter = 1;
let attachmentCounter = 1;
let requestCounter = 1;

export const buildCitizen = (
  overrides: Partial<Citizen> = {}
): Citizen => {
  const id = citizenCounter++;

  return {
    id,
    firstName: `John${id}`,
    lastName: `Doe${id}`,
    email: `john${id}@test.com`,
    ...overrides,
  };
};

export const buildAttachment = (
  overrides: Partial<Attachment> = {}
): Attachment => {
  const id = attachmentCounter++;

  return {
    id,
    fileName: `document-${id}.pdf`,
    mimeType: "application/pdf",
    ...overrides,
  };
};

export const buildServiceRequest = (
  overrides: Partial<ServiceRequest> = {}
): ServiceRequest => {
  const id = requestCounter++;

  return {
    id,
    title: `Request ${id}`,
    description: `Description ${id}`,
    citizen: buildCitizen(),
    attachments: [buildAttachment()],
    ...overrides,
  };
};