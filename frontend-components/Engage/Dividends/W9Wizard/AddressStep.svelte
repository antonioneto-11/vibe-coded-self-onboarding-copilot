<script lang="ts">
  import {writable} from 'svelte/store';
  import type {Writable} from 'svelte/store';

  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import type {Entity} from 'Store/investorProfile/entityStore';
  import {w9FormData} from 'Store/engage/w9FormStore';

  // AddressAutoComplete expects Writable<Entity>, but the W9 store has all the
  // address fields it needs (addressLine1, addressLine2, city, postalCode,
  // countryCode, country, regionCode, region). We cast to satisfy the type
  // constraint — AddressAutoComplete only reads/writes those address fields and
  // spreads the rest via `store.update(prev => ({...prev, ...}))`.
  const addressStore = w9FormData as unknown as Writable<Entity>;

  const errorList = writable({});
</script>

<div class="flex flex-col gap-5">
  <p class="text-sm text-gray-500">
    Enter your U.S mailing address as it appears on your tax return document.
    (The W-9 requires a U.S address)
  </p>

  <AddressAutoComplete store={addressStore} {errorList} />
</div>
