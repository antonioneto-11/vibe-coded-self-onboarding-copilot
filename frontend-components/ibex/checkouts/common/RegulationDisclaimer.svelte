<script lang="ts">
  import {deal, dealType} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {openLinksInNewTab} from 'Utility/formatters/replaceAnchorTags';

  const validDealType = $dealType?.isRegCf || $dealType?.isOm;
  const disclaimer = openLinksInNewTab($deal?.setting?.disclaimer_page_content);
</script>

{#if validDealType}
  <div class="disclaimer mt-3" data-testid="disclaimer-container">
    <h6 class="title">{$deal?.setting?.disclaimer_title_content}</h6>

    <div class="pl-2">{@html disclaimer}</div>
  </div>
{/if}

<style lang="postcss">
  .disclaimer {
    font-size: 0.875rem;
  }
</style>
