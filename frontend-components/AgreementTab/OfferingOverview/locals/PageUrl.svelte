<script lang="ts">
  import {LinkPosition} from 'Components/AgreementTab/OfferingOverview/types';

  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';

  import AgreementField from './AgreementField.svelte';
</script>

<AgreementField
  id="page-url"
  label="Edit page URL"
  description="to configure your domain."
  class="page-url"
  data-testid="page-url-input"
  bind:value={$offeringDetailsStore.page_url.directory}
  isEditable={$offeringDetailsStore.page_url.can_update_directory}
  link={{
    text: 'Click here',
    href: `/companies/${$offeringDetailsStore.company_id}/settings?subtab=domain_configuration`,
    position: LinkPosition.START,
  }}
>
  <div slot="decoration" class="decoration domain">
    {$offeringDetailsStore.page_url.domain}/
  </div>
</AgreementField>

<style lang="scss">
  .decoration:not(:empty).domain {
    white-space: nowrap;
    max-width: 65%;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: auto;
  }
</style>
