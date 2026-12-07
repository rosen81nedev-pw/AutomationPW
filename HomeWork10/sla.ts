import { ServiceRequest } from "./types";

// SLA rules: priority 1 → 4 hours, priority 2-3 → 24 hours, priority 4-5 → 72 hours.
// Resolved requests are never overdue.
// Tip: no magic numbers. Give every number a name.

export function slaHours(priority: number): number {
  if (priority < 1 || priority > 5) throw new Error(`Bad priority: ${priority}`);
  return priority === 1 ? 4 : priority <= 3 ? 24 : 72;
}

export const isOverdue = (r: ServiceRequest): boolean =>
  r.status !== 'Resolved' && r.hoursOpen > slaHours(r.priority);
