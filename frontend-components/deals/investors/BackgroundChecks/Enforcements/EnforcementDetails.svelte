<script lang="ts">
  import type {Enforcement} from 'Store/deals/investors/BackgroundChecksStore';

  export let enforcement: Enforcement;
</script>

<div
  data-testid="enforcement-details"
  class="enforcement-details-container top-border"
>
  {#if enforcement.source}
    <div>
      <span class="bold">Source</span>
      <br />
      <span>{enforcement.source}</span>
    </div>
  {/if}
  {#if enforcement.first_name}
    <div>
      <span class="bold">First Name</span>
      <br />
      <span>{enforcement.first_name}</span>
    </div>
  {/if}
  {#if enforcement.last_name}
    <div>
      <span class="bold">Last Name</span>
      <br />
      <span>{enforcement.last_name}</span>
    </div>
  {/if}
  {#if enforcement.address}
    <div>
      <span class="bold">Address</span>
      <br />
      <span>{enforcement.address}</span>
    </div>
  {/if}
  {#if enforcement.date_of_birth}
    <div>
      <span class="bold">Date of Birth</span>
      <br />
      <span>{enforcement.date_of_birth}</span>
    </div>
  {/if}
  {#if enforcement.comments}
    <div>
      <span class="bold">Comments</span>
      <br />
      <span>{enforcement.comments}</span>
    </div>
  {/if}
  {#if enforcement.links?.length > 0}
    <div>
      <span class="bold">Links</span>
      <br />
      {#each enforcement.links as link}
        <span>{link}</span>
        <br />
      {/each}
    </div>
  {/if}
</div>

<style lang="postcss">
  .bold {
    color: #101828;
    font-weight: 500;
  }

  .enforcement-details-container {
    display: flex;
    flex-direction: column;
    padding: 1rem;
    gap: 0.65rem;
    line-height: 1.3;
  }

  .top-border {
    border-top: 1px solid #eaecf0;
  }
</style>
