<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import TileContent from 'Components/deals/settings/PlatformEmails/Common/TileContent.svelte';
  import {
    PlatformEmailsKinds as Kind,
    dealDetailsStore as dealDetails,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import Tile from 'Components/deals/settings/PlatformEmails/Common/Tile.svelte';

  export let canEditPlatformEmails: boolean = false;

  const restrictedKinds = [
    Kind.PaymentInstructions,
    Kind.MicrodepositEmail,
    Kind.AccessLink,
    Kind.VolumeBonusEmail,
  ];
</script>

<Card
  data-testid="restricted-emails-section"
  id="restricted-emails"
  class="scroll-mt-[70px]"
>
  <div class="flex flex-col gap-3">
    <h3 class="text-lg font-medium mb-3">Restricted customization emails</h3>
    {#each restrictedKinds as kind}
      <Tile>
        <TileContent
          section={$platformEmailsStore[kind]}
          hasSwitch={false}
          canEditPlatformEmails={canEditPlatformEmails &&
            $dealDetails.masterDeal}
        />
      </Tile>
    {/each}
  </div>
</Card>
