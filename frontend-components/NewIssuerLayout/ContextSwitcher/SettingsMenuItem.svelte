<script lang="ts">
  import {selectedContext} from 'Store/selectedContextStore';
  import {MenuItemAvatarIcon} from 'Catalyst/components/MenuItemAvatarIcon';
  import {originURL} from 'Utility/fetchAuth';

  const entityNameForURL =
    $selectedContext.type === 'Enterprise' ? 'enterprises' : 'companies';

  $: settingsURL = new URL(
    `/${entityNameForURL}/${$selectedContext.id}/settings`,
    originURL
  ).href;
</script>

<MenuItemAvatarIcon
  icon="tune"
  label={`${$selectedContext.type} settings`}
  href={settingsURL}
/>
