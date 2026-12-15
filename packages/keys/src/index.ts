/** Identity, event signing and the ecash signing maths. */

export {
  createIdentity,
  eventId,
  identityFromSeed,
  pubkeyFromSecretKey,
  randomSeed,
  secretFromSeed,
  signEvent,
  verifyDigest,
  verifyEvent,
  verifyMessage,
  type EventTemplate,
  type Identity,
  type SignedEvent,
} from "./identity.ts";

export {
  deriveMintKeyset,
  hashToCurve,
  keysetId,
  publicKeyset,
  secretToY,
  serialisePublicKeyset,
  signBlinded,
  validateBlindedMessage,
  verifyDleq,
  verifyProof,
  type BlindedMessage,
  type BlindedSignature,
  type MintKeyset,
  type MintKeysetOptions,
  type Proof,
} from "./mint.ts";
