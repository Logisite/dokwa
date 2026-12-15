/** Receipts, permission slips, badges and the lesson gate. */

export {
  BADGE_KIND,
  RECEIPT_KIND,
  SLIP_KIND,
  readBadge,
  readReceipt,
  readSlip,
  signBadge,
  signReceipt,
  signSlip,
  type BadgeInput,
  type ReadFail,
  type ReadOk,
  type ReadResult,
  type ReceiptInput,
  type SlipInput,
} from "./records.ts";

export { open, openWithSeed, seal } from "./seal.ts";

export {
  openGate,
  type GateOptions,
  type GateResult,
  type GateRule,
  type GateWarning,
  type LessonGate,
} from "./gate.ts";
