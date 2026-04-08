<script lang="ts">
  import RightAngleArrow from 'Components/Common/icons/RightAngleArrow.svelte';
  import type {EntityTypeItem} from 'Store/investorProfile/profilesStore';

  export let entityType: EntityTypeItem;
</script>

<div
  class="row card-profile p-1 m-0 my-2"
  data-testid="select-{entityType.type}-type-btn"
  on:click={() => entityType.onClick(entityType.type, entityType.step)}
  on:keydown={() => entityType.onClick(entityType.type, entityType.step)}
  role="button"
  tabindex="0"
>
  <div class="col-12 d-flex">
    <div class="p-1 profile-type-icon">
      <svelte:component this={entityType.icon} />
    </div>
    <div class="p-2 text-capitalize">{entityType.type}</div>
    <div class="p-2 ml-auto">
      <RightAngleArrow />
    </div>
  </div>
</div>

<style lang="postcss">
  .profile-type-icon {
    & :global(path) {
      stroke: #667085;
    }
  }
  .card-profile {
    background-color: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 0.25rem;
    cursor: pointer;
  }

  .text-capitalize {
    font-weight: 500;
  }
</style>
