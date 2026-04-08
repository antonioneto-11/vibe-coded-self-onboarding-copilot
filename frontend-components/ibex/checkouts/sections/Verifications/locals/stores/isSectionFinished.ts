import {derived, writable, type Readable} from 'svelte/store';
import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {Attachment506c} from 'Utility/investorFlow/entity';
import type {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
import type {ExternalAccreditationVerifier} from 'Utility/investorFlow/entity.ts';

export const isSectionFinished = writable(false);

export const selectedVerificationMethod: Readable<VerificationMethod> = derived(
  investor,
  investor => {
    return investor?.verification_506c_request?.verification_method;
  }
);

export const attachments506c: Readable<Attachment506c[]> = derived(
  investor,
  investor => {
    return investor?.attachments_506c ?? [];
  }
);

export const externalVerifier: Readable<ExternalAccreditationVerifier> =
  derived(investor, investor => {
    return investor?.verification_506c_request?.external_accreditation_verifier;
  });
