<script lang="ts">
  import {ancillaryFeeSettingsStore} from '../ancillaryFeeSettingsStore';
  import {FeeType} from 'Utility/deals/settings/AncillaryFees';

  $: feeType = $ancillaryFeeSettingsStore.fee_type || FeeType.Flat;
</script>

<div class="outer-container">
  <div class="radio-group">
    <label>
      <input
        type="radio"
        bind:group={$ancillaryFeeSettingsStore.fee_type}
        value={FeeType.Flat}
      />
      Flat fee
    </label>
    <label>
      <input
        type="radio"
        bind:group={$ancillaryFeeSettingsStore.fee_type}
        value={FeeType.Percentage}
      />
      Percentage fee
    </label>
    <label>
      <input
        type="radio"
        bind:group={$ancillaryFeeSettingsStore.fee_type}
        value={FeeType.FlatAndPercentage}
      />
      Flat & Percentage Fee
    </label>
  </div>

  <div class="input-container">
    {#if [FeeType.FlatAndPercentage, FeeType.Percentage].includes(feeType)}
      <div class="d-flex">
        <div class="decoration">%</div>
        <input
          bind:value={$ancillaryFeeSettingsStore.fee_percentage}
          name="fee_percentage"
          type="text"
        />
      </div>
    {/if}

    {#if [FeeType.Flat, FeeType.FlatAndPercentage].includes(feeType)}
      <div class="d-flex">
        <div class="decoration">$</div>
        <input
          bind:value={$ancillaryFeeSettingsStore.flat_fee}
          name="flat_fee_dollars"
          type="text"
        />
      </div>
    {/if}
  </div>
</div>

<style lang="scss">
  .outer-container {
    display: flex;
    flex-direction: column;
  }

  .decoration {
    border: 1px solid #d0d5dd;
    border-bottom-left-radius: 4px;
    border-top-left-radius: 4px;
    color: #667085;
    font-family: Inter, sans-serif;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
    text-align: center;
    min-width: 2.875rem;
    height: 2.875rem;
    & + input {
      border-left: 0;
    }
  }

  .input-container {
    display: flex;
    gap: 1rem;
    & > * {
      width: 100%;
    }

    & input {
      background: #fff;
      border: 1px solid #d0d5dd;
      border-radius: 0 4px 4px 0;
      color: #667085;
      font-size: 1rem;
      font-weight: 400;
      line-height: 1.5;
      padding: 0.625rem 0.875rem;
      width: 100%;
    }
  }

  .radio-group {
    display: flex;

    & > * + * {
      margin-left: 1.5rem;
    }

    & > label {
      display: flex;

      & > input {
        margin-right: 0.5rem;
      }
    }
  }
</style>
