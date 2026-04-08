<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';

  export let fullName: string = '';
  export let profileType: string = '';
  export let badgeColor: string = '';
</script>

<div class="header-container">
  <h5 class="title">{fullName}</h5>

  <Badge text={profileType} type={badgeColor} inline small />
</div>

<style lang="scss">
  .title {
    font-size: 1.125rem;
  }

  .header-container {
    display: inline-flex;
    color: #354764;
    word-wrap: break-word;
    gap: 1rem;
  }
</style>
