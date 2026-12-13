export interface Citizen {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Attachment {
  id: number;
  fileName: string;
  mimeType: string;
}

export interface ServiceRequest {
  id: number;
  title: string;
  description: string;
  citizen: Citizen;
  attachments: Attachment[];
}