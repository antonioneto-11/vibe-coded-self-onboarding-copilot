<script lang="ts">
  import type {BaseProfile} from 'Store/investorProfile/profilesStore';
  import {getName} from 'Utility/taAutomations/investorProfiles';
  export let owner: BaseProfile;
  export let type: string;
</script>

<div class="d-flex" data-testid="name-container">
  <h6>{getName(owner)}</h6>
  <div class="type px-2 py-0">{type}</div>
</div>

<style lang="css">
  .type {
    font-style: italic;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
  }
</style>
