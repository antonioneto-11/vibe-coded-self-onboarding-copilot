<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import LandingPagePreviewer from 'Components/Ttw/ReservationCampaigns/Settings/LandingPagePreviewer.svelte';
  import EditorLandingPage from 'Components/Ttw/ReservationCampaigns/Settings/EditorLandingPage.svelte';

  export let hidden: boolean = true;
  export let campaignId: number;
  export let pageId: string;

  let htmlContent: string = '';

  const onPageSaved = (event: CustomEvent): void => {
    const content = event.detail;

    htmlContent = content.htmlFile;
    if (!content.persist) {
      hidden = true;
    }
  };
</script>

<div class="flex justify-end items-end">
  <Button
    label="Edit design"
    size="md"
    style="filled"
    on:click={() => (hidden = false)}
    data-testId="edit-design-button"
  />
</div>
<div class="mt-4 preview-card">
  <LandingPagePreviewer {campaignId} {pageId} bind:htmlContent />
</div>

<EditorLandingPage {pageId} bind:hidden on:pageSaved={onPageSaved} />

<style lang="scss">
  .preview-card {
    width: 100%;
    height: 65rem;
    background-color: #f3f4f6;
    border-radius: 0.5rem;
    padding: 2rem;
  }
</style>
