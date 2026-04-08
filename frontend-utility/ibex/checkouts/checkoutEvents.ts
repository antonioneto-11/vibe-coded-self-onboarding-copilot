export enum CheckoutEventAction {
  PROFILE_CREATED = 'profile-created',
  PROFILE_UPDATED = 'profile-updated',
  PROFILE_SELECTED = 'profile-selected',
}

export const raiseCheckoutEvent = <T extends Record<string, unknown>>(
  action: CheckoutEventAction,
  payload: T
) => {
  const sanitizedPayload = removeTaxPayerIdsFromPayload(payload);

  const event = new CustomEvent<{
    action: CheckoutEventAction;
    payload: Partial<T>;
  }>('dm-checkout-event', {detail: {action, payload: sanitizedPayload}});
  window.dispatchEvent(event);
};

const PII_FIELDS = [
  'taxpayer_id',
  'signing_officer_taxpayer_id',
  'joint_holder_taxpayer_id',
  'beneficiary_taxpayer_id',
] as const;

// Clone that preserves Dates/arrays; falls back to shallow clone if needed
const clonePreservingTypes = <T extends Record<string, unknown>>(
  value: T
): T => {
  // Prefer structuredClone when available to keep Dates/arrays intact
  const globalAny = globalThis as unknown as {structuredClone?: <U>(v: U) => U};
  if (typeof globalAny.structuredClone === 'function') {
    return globalAny.structuredClone(value as T);
  }
  // Fallback: shallow clone (enough for our sanitizer that mutates top-level only)
  return {...value};
};

const removeRootPii = (obj: Record<string, unknown>): void => {
  PII_FIELDS.forEach(field => {
    if (field in obj) delete obj[field];
  });
};

const isPlainObject = (val: unknown): val is Record<string, unknown> =>
  Object.prototype.toString.call(val) === '[object Object]';

const stripTaxpayerIdFromArray = (arr: unknown[]): unknown[] =>
  arr.map(item => {
    if (isPlainObject(item)) {
      const copy = {...item};
      delete copy.taxpayer_id;
      return copy;
    }
    return item;
  });

const sanitizeBeneficialOwners = (obj: Record<string, unknown>): void => {
  if ('beneficial_owners' in obj) {
    const owners = (obj as Record<string, unknown>).beneficial_owners as
      | unknown[]
      | undefined;
    if (Array.isArray(owners)) {
      (obj as Record<string, unknown>).beneficial_owners =
        stripTaxpayerIdFromArray(owners);
    }
  }
};

const sanitizeTrustees = (obj: Record<string, unknown>): void => {
  if ('trustees' in obj) {
    const trustees = (obj as Record<string, unknown>).trustees as
      | unknown[]
      | undefined;
    if (Array.isArray(trustees)) {
      (obj as Record<string, unknown>).trustees =
        stripTaxpayerIdFromArray(trustees);
    }
  }
};

const removeTaxPayerIdsFromPayload = <T extends Record<string, unknown>>(
  payload: T
): Partial<T> => {
  const sanitizedPayload = clonePreservingTypes(payload) as T;
  removeRootPii(sanitizedPayload);
  sanitizeBeneficialOwners(sanitizedPayload);
  sanitizeTrustees(sanitizedPayload);
  return sanitizedPayload;
};
