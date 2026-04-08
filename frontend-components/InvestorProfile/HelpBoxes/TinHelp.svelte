<script lang="ts">
  import HelpBox from 'Components/Common/Form/HelpBox.svelte';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import TinHelpText from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadge/TinHelpText.svelte';

  export let nationalId: string;

  const random_id_index = Math.random().toString(36).substring(2, 15);
  const enableUkOnlyRegS = $dealFlags?.enable_uk_only_reg_s;
</script>

{#if !enableUkOnlyRegS}
  <HelpBox
    title="We are required by law to collect this information. Expand to learn more."
    id="tin-help-{random_id_index}"
  >
    <TinHelpText {nationalId} />
  </HelpBox>
{/if}
