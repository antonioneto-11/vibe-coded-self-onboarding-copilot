<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import {
    getPostLaunchOverviewLinks,
    getQrCode,
  } from 'Utility/ttw/campaignUtility';
  import QrCode from 'Components/Common/QrCode.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {Icon} from 'Catalyst/components/Icon';

  export let edit: boolean = false;

  const overviewList = getPostLaunchOverviewLinks($currentCampaign);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const copyToClipboard = (value: any): void => {
    navigator.clipboard.writeText(value);
  };

  const enableEdit = (): void => {
    edit = true;
  };
</script>

<div class="overview-container" data-testId="overview-preview">
  <Card>
    <section>
      <div class="title-container">
        <h2>Campaign settings</h2>
        <div class="edit-button-container">
          <Button
            label="Edit"
            leadingIcon="edit"
            style="outlined"
            on:click={enableEdit}
            data-testId="open-edit-form"
          />
        </div>
      </div>
      <hr class="separator" />
      <ul class="list-container">
        {#each overviewList as item}
          <li>
            <p class="label">{item.label}</p>
            <div class:copy-container={item.copyToClipboard}>
              {#if item.copyToClipboard}
                <p
                  class="truncate"
                  style="color: #475467;"
                  data-testId={item.testId}
                >
                  {item.value || ''}
                </p>
                <Button
                  label="Copy"
                  leadingIcon="link"
                  style="text"
                  size="md"
                  on:click={() => copyToClipboard(item.value)}
                  data-testId={`${item.testId}-button`}
                />
              {:else if Array.isArray(item.value)}
                <div class="tags-container" data-testId={item.testId}>
                  {#each item.value as tag}
                    <span>{tag}</span>
                  {/each}
                </div>
              {:else}
                <p
                  class:truncate={item.testId === 'campaign-redirect-url'}
                  data-testId={item.testId}
                >
                  {item.value || ''}
                </p>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    </section>
  </Card>
  {#await getQrCode($currentCampaign.id) then qrCodeUrl}
    {#if qrCodeUrl}
      <div data-testId="ttw-qr-code">
        <Card size="sm" class="mt-4">
          <div class="flex justify-between title-container">
            <div class="flex items-center gap-2" data-testId="qr-code-title">
              Reservation QR code
              <Tooltip
                tooltipText="Copy this QR code to share your reservation round."
                id="qr-code-tooltip"
              >
                <div class="flex items-center justify-center w-4 h-4">
                  <Icon name="info" />
                </div>
              </Tooltip>
            </div>
          </div>
          <hr class="separator pb-4" />
          <QrCode
            {qrCodeUrl}
            fileName={`QR-code-${$currentCampaign.name}.png`}
          />
        </Card>
      </div>
    {/if}
  {/await}
</div>

<style lang="scss">
  .overview-container {
    max-width: 720px;
  }

  .title-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
    color: #354764;
  }

  .edit-button-container {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }

  .separator {
    margin: 18px 0;
  }

  .list-container {
    display: grid;
    grid-auto-flow: row;
    gap: 20px;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: #475467;
  }

  li {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: center;

    p {
      text-wrap: wrap;
    }
  }

  .tags-container {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;

    span {
      padding: 4px 8px;
      border: 1px solid #d0d5dd;
      border-radius: 20px;
    }
  }

  .label {
    color: #60728e;
    font-weight: 400;
    padding-right: 2rem;
  }

  .copy-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: #2e9990;
    font-size: 14px;
    font-weight: 500;
    line-height: 24px;
  }
</style>
