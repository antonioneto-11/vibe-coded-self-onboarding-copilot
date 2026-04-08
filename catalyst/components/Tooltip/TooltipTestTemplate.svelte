<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {Tooltip} from '.';
</script>

<Button label="Hover me" data-testid="hover-tooltip-trigger" />
<Tooltip {...$$restProps} label="Hover tooltip text" />

<Button label="Click me" data-testid="click-tooltip-trigger" />
<Tooltip {...$$restProps} trigger="click" label="Click tooltip text" />
