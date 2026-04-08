<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import CadenceControl from 'Components/deals/settings/PlatformEmails/Common/CadenceControl.svelte';
  import ReminderEmailTileContent from 'Components/deals/settings/PlatformEmails/Common/ReminderEmailTileContent.svelte';
  import TileHeader from 'Components/deals/settings/PlatformEmails/Common/TileHeader.svelte';
  import TileContent from 'Components/deals/settings/PlatformEmails/Common/TileContent.svelte';
  import {
    PlatformEmailsKinds as Kind,
    platformEmailsStore,
    cadencesChanged,
    dealDetailsStore as dealDetails,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import Tile from 'Components/deals/settings/PlatformEmails/Common/Tile.svelte';
  import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let canEditPersonalizedEmail: boolean = true;
  export let canEditPlatformEmails: boolean = false;

  const handleCadenceChange = (event: CustomEvent, kinds: Array<string>) => {
    const reminderNumber = event.detail.reminderNumber;
    const reminderType = event.detail.reminderType;

    platformEmailsStore.update(currentSectionsContent => {
      kinds.forEach(kind => {
        currentSectionsContent[kind].platformEmail = {
          ...currentSectionsContent[kind].platformEmail,
          reminderNumber,
          reminderType,
        };
      });

      return currentSectionsContent;
    });
    cadencesChanged.set(true);
  };

  $: funnelStartReminderPlatformEmail =
    $platformEmailsStore[Kind.FunnelStartReminder].platformEmail;
  $: documentReminderPlatformEmail =
    $platformEmailsStore[Kind.DocumentReminderEmail].platformEmail;
</script>

<Card
  data-testid="investment-emails-section"
  id="investment-emails"
  class="scroll-mt-[70px]"
>
  <div class="flex flex-col gap-3">
    <h3 class="text-lg font-medium mb-3">Investment related emails</h3>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.IntroductionEmail]}
        {canEditPlatformEmails}
      />
    </Tile>
    {#if canEditPersonalizedEmail}
      <Tile>
        <TileContent
          section={$platformEmailsStore[Kind.ManualEmail]}
          hasSwitch={false}
          {canEditPlatformEmails}
        />
      </Tile>
    {/if}
    <Tile>
      <TileHeader title="Reminder emails">
        <svelte:fragment slot="controls">
          <CadenceControl
            reminderNumber={funnelStartReminderPlatformEmail?.reminderNumber}
            reminderType={funnelStartReminderPlatformEmail?.reminderType}
            {canEditPlatformEmails}
            on:change={event =>
              handleCadenceChange(event, [
                Kind.FunnelStartReminder,
                Kind.MidFunnelReminder,
                Kind.EndOfFunnelReminder,
              ])}
          />
        </svelte:fragment>
      </TileHeader>
      <ReminderEmailTileContent
        section={$platformEmailsStore[Kind.FunnelStartReminder]}
        {canEditPlatformEmails}
      />
      <TileContent
        section={$platformEmailsStore[Kind.MidFunnelReminder]}
        {canEditPlatformEmails}
      />
      <TileContent
        section={$platformEmailsStore[Kind.EndOfFunnelReminder]}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileHeader title="Payment emails" />
      <TileContent
        section={$platformEmailsStore[Kind.PaymentReminderEmail]}
        {canEditPlatformEmails}
      />
      <TileContent
        section={$platformEmailsStore[Kind.PaymentFailureEmail]}
        {canEditPlatformEmails}
      />
      <TileContent
        section={$platformEmailsStore[Kind.PaymentConfirmationEmail]}
        {canEditPlatformEmails}
      />
      <TileContent
        section={$platformEmailsStore[Kind.RefundEmail]}
        {canEditPlatformEmails}
      />
    </Tile>
    {#if $dealDetails.type === DealRaiseTypeCodes.WARRANTS || $dealDetails.masterDeal}
      <Tile>
        <TileContent
          section={$platformEmailsStore[Kind.WarrantExpiryReminder]}
          {canEditPlatformEmails}
        />
      </Tile>
    {/if}
    {#if $dealDetails.alloySearchEnabled || $dealDetails.masterDeal}
      <Tile>
        <TileHeader title="Document reminder">
          <svelte:fragment slot="controls">
            <CadenceControl
              reminderNumber={documentReminderPlatformEmail?.reminderNumber}
              reminderType={documentReminderPlatformEmail?.reminderType}
              {canEditPlatformEmails}
              on:change={event =>
                handleCadenceChange(event, [Kind.DocumentReminderEmail])}
            />
          </svelte:fragment>
        </TileHeader>
        <TileContent
          section={$platformEmailsStore[Kind.DocumentReminderEmail]}
          {canEditPlatformEmails}
        />
      </Tile>
    {/if}
    {#if $dealDetails.type === DealRaiseTypeCodes.REG_D_506_C || $dealDetails.masterDeal}
      <Tile>
        <TileContent
          section={$platformEmailsStore[Kind.AccreditationDocumentsReminder]}
          {canEditPlatformEmails}
        />
      </Tile>
    {/if}
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.NextStepsEmail]}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.AcceptanceEmail]}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.ResetSignature]}
        {canEditPlatformEmails}
      />
    </Tile>
    <Tile>
      <TileContent
        section={$platformEmailsStore[Kind.ResetAgreement]}
        {canEditPlatformEmails}
      />
    </Tile>
  </div>
</Card>
