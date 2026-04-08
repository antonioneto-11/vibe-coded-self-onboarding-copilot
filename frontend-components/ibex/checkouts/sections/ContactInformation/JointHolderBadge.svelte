<script lang="ts">
  import type {Entity} from 'Store/investorProfile/entityStore';
  import {getHoldingTypeLabel} from 'Utility/investorProfile/investorProfileForm';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';

  export let entityStore: Entity;

  $: jointHolder = entityStore.jointHolder;
</script>

<div class="joint-holder-container" data-testid="joint-holder-badge-container">
  <div class="contact-info">
    {#if entityStore?.firstName && $jointHolder.firstName}
      <p class="names">
        {capitalizeFirstLetter(entityStore?.firstName)} & {capitalizeFirstLetter(
          $jointHolder.firstName
        )}
      </p>
    {/if}
    {#if entityStore?.subTypeCode}
      <p class="joint-type" data-testid="joint-type">
        {getHoldingTypeLabel(entityStore?.subTypeCode)}
      </p>
    {/if}
  </div>
</div>

<style lang="postcss">
  .joint-holder-container {
    background: #ffffff;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 4px;
    padding: 10px 14px;
    margin: 1.25rem 0 0.5rem;
  }

  .contact-info {
    display: flex;
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    color: #101828;
  }

  .names {
    color: #101828;
    margin-right: 0.7rem;
    margin-bottom: 0;
  }

  .joint-type {
    color: #667085;
    margin-bottom: 0;
  }
</style>
