<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  export let text: string;
</script>

<div class="domain-alert-banner" data-testid="configured-domain-banner">
  <span class="banner-icon">
    <Icon name="info" density="compact" size="16dp" />
  </span>
  <span class="banner-text">
    {text}
  </span>
</div>

<style lang="postcss">
  .domain-alert-banner {
    display: flex;
    gap: 0.75rem; /* 12px */
    padding: 0.75rem; /* 12px */
    border-radius: 0.5rem; /* 8px */
    background-color: #faf6f9;
    & .banner-icon {
      color: #aa6795;
    }
    & .banner-text {
      color: #677893;
    }
  }
</style>
