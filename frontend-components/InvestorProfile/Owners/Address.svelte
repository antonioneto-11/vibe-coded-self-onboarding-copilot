<script lang="ts">
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import {
    entityAddressForDisplay,
    formatAddressTwoLine,
  } from 'Utility/commons/addressDisplay';
  export let owner: BaseEntity;

  const {line1, line2} = formatAddressTwoLine(entityAddressForDisplay(owner));
</script>

<div class="address" data-testid="address-container">
  <div>{line1}</div>
  <div>{line2}</div>
</div>

<style lang="css">
  .address {
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.25rem;
    color: #262626;
  }
</style>
