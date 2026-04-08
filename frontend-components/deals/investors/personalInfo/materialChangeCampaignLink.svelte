<script lang="ts">
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme} from 'Types/shared/Button';
  import {alerts} from 'Store/globalStore';

  export let optInLink: string = '';

  const copyLinkToClipboard = () => {
    navigator.clipboard.writeText(optInLink);
    alerts.add('success', 'Link copied to clipboard.', true, true);
  };

  const disabled = !optInLink;

  const disabledTooltipText =
    'This investor does not have eligible opt-in links.';

  const colorScheme = disabled
    ? ButtonColorScheme.GRAY
    : ButtonColorScheme.PRIMARY;
</script>

<Button
  on:click={copyLinkToClipboard}
  data-testid="opt-in-link-button"
  {colorScheme}
  {disabled}
  {disabledTooltipText}
>
  Material Change Campaign Link
</Button>
