<script lang="ts">
  import {companiesIds} from 'Store/companiesStore';
  export let companiesCount: number;
</script>

{#if $companiesIds.length}
  <div class="showing-container">
    Showing <span class="showed-item">{$companiesIds.length}</span> of
    <span class="showed-item">{companiesCount}</span>
  </div>
{:else}
  <div class="showing-container">
    Showing <span class="showed-item">{companiesCount}</span> of
    <span class="showed-item">{companiesCount}</span>
  </div>
{/if}

<style>
  .showing-container {
    font-style: normal;
    font-weight: 500;
    font-size: 14px;
    line-height: 16px;
    color: #454443;
    margin-top: 25px;
    margin-bottom: 16px;
  }
  .showed-item {
    font-weight: 600;
  }
</style>
