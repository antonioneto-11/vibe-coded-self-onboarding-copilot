<script lang="ts">
  import type {Writable} from 'svelte/store';

  import type {Investor, PersonalInfo} from 'Utility/investorFlow/entity';

  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';

  import Checkbox from 'Catalyst/components/Checkbox/Checkbox.svelte';

  export let store: Writable<Investor | PersonalInfo> = investor;
  export let disabled: boolean = false;

  $: klass = $$restProps.class;

  const label =
    'Text me alerts about promotions, upcoming events and offering closing deadlines. No purchase necessary. Reply STOP to unsubscribe.';
</script>

<div class={klass} data-testid="sms-marketing-consent">
  <Checkbox {label} bind:checked={$store.sms_marketing_consent} {disabled} />
</div>
