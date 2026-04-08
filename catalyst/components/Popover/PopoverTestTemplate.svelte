<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {Popover} from '.';
</script>

<div class="space-x-4">
  <Button id="hover-trigger" label="Hover me" data-testid="hover-trigger" />
  <Button id="click-trigger" label="Click me" data-testid="click-trigger" />
</div>

<Popover
  {...$$restProps}
  placement="bottom"
  trigger="hover"
  triggeredBy="#hover-trigger"
>
  The quick brown fox jumps over the lazy dog.
</Popover>
<Popover
  {...$$restProps}
  placement="bottom"
  trigger="click"
  triggeredBy="#click-trigger"
>
  The quick brown fox jumps over the lazy dog.
</Popover>
