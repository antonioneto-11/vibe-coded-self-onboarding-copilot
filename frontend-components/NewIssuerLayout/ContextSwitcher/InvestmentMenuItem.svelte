<script lang="ts">
  import {MenuItemAvatarIcon} from 'Catalyst/components/MenuItemAvatarIcon';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import {hasInvestments} from 'Store/userContextsStore';

  const navigateToInvestments = () => {
    window.open('/dashboard', '_blank', 'noopener,noreferrer');
  };
</script>

{#if $hasInvestments}
  <MenuItemAvatarIcon
    icon="trending_up"
    trailingIcon={true}
    label="My Investments"
    on:click={navigateToInvestments}
  />
  <MenuDivider />
{/if}
