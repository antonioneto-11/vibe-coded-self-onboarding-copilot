<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import TileContent from 'Components/deals/settings/PlatformEmails/Common/TileContent.svelte';
  import {
    PlatformEmailsKinds as Kind,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import Tile from 'Components/deals/settings/PlatformEmails/Common/Tile.svelte';

  export let canEditPlatformEmails: boolean = false;
</script>

<Card
  data-testid="campaign-emails-section"
  id="campaign-updates"
  class="scroll-mt-[70px]"
>
  <div class="flex flex-col gap-3">
    <h3 class="text-lg font-medium mb-3">Campaign updates</h3>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.ClosingCampaignEmail]}
        hasSwitch={false}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.ClosingOptOutEmail]}
        hasSwitch={false}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.MaterialChangeEmail]}
        hasSwitch={false}
        {canEditPlatformEmails}
      />
    </Tile>
  </div>
</Card>
