export const EPISODE_FORMATS = {};
export const DEPTH_TIERS = {};
export const CURRENCY_LOCKS = new Set(["USD", "GBP", "EUR", "MULTI"]);
export function auditProjectAgainstShowBible() { return { ok: true, isLegacyExempt: true, errors: [], warnings: [] }; }
export function printAuditReport() {}
export function cmdAudit() {}
