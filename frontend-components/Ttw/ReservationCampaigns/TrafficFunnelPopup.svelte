<script lang="ts">
  import {onMount} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Popup from 'Components/Common/Popup/Popup.svelte';
  import {currentCompany} from 'Store/companiesStore';
  import {originURL} from 'Utility/fetchAuth';
  import CreateCampaignImage from '../../../../assets/images/create-ttw-campaign.png';
  import {dismissTtwFunneling} from 'Utility/companies/reservations/reservationUtility';
  import {getShareholdersStore} from 'Store/engage/issuer/ShareholdersStore';
  import {roundedNumber} from 'Utility/formatters/roundNumbers';
  import {dollarsToString} from 'Utility/formatters/currency';
  import KnowMore from 'Components/Ttw/ReservationCampaigns/KnowMore.svelte';

  const membersLimit: number = 200;

  let openPopup: boolean = false;
  let openKnowMore: boolean = false;
  const hash = window.location.hash;

  const handleOpenInfo = () => {
    openPopup = false;
    openKnowMore = true;
  };

  const handleCreateCampaign = () => {
    window.location.href = `${originURL}/v2/ttw/${$currentCompany.id}/campaigns`;
  };

  const handleDismissPopup = async (): Promise<void> => {
    await dismissTtwFunneling();
    openPopup = false;
  };

  $: membersCount = $getShareholdersStore?.rowsCount;
  $: roundedTotalMembers = dollarsToString(
    roundedNumber(membersCount, membersLimit),
    {removeZeroCents: true}
  );

  onMount(() => {
    setTimeout(() => {
      openPopup = true;
    }, 2000);
    if (hash === '#knowMore') {
      openKnowMore = true;
    }
  });
</script>

<Popup bind:open={openPopup} on:close={handleDismissPopup}>
  <svelte:fragment slot="image">
    <img src={CreateCampaignImage} alt="Create your first campaign" />
  </svelte:fragment>
  <svelte:fragment slot="content">
    <div class="traffic-funnel-container">
      <h2 class="title">Create your first campaign</h2>
      <p class="description">
        {`You have ${
          membersCount > membersLimit ? 'over' : ''
        } ${roundedTotalMembers} members as part your community. Campaigns are a
        great way to gauge the investment appetite of your community members.
        Create your first campaign.`}
      </p>
      <div class="buttons-container">
        <CatalystApp>
          <Button
            label="Know more"
            style="outlined"
            on:click={handleOpenInfo}
            data-testId="know-more-button"
          />
          <Button
            label="Create campaign"
            on:click={handleCreateCampaign}
            data-testId="create-campaign-button"
          />
        </CatalystApp>
      </div>
    </div>
  </svelte:fragment>
</Popup>

<KnowMore bind:openKnowMore />

<style lang="scss">
  .traffic-funnel-container {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .title {
    color: #344054;
    font-size: 1.25rem;
    font-weight: 500;
    line-height: 1.875;
  }

  .description {
    color: #667085;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .buttons-container {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
</style>
