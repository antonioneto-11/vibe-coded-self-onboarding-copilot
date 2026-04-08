<script lang="ts">
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {State} from 'Types/deals/investors/verification506cRequests';

  $: newDocumentsRequested =
    State.NEW_DOCUMENTS_REQUESTED ===
    $investor?.verification_506c_request?.state;

  const defaultEmailNote =
    'We cannot verify your accreditation based on the documents you uploaded. Please upload new ones.';
  const emailNote =
    $investor?.verification_506c_request?.reminder_email_note ||
    defaultEmailNote;
</script>

{#if newDocumentsRequested}
  <SectionNotice class="!mb-4" semantic="error" title="Further proof required">
    {@html emailNote}
  </SectionNotice>
{/if}
