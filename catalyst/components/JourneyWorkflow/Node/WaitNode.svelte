<script lang="ts">
  import {baseNodeTvProps} from '.';

  export let title: string = '';

  $: baseNodeTvSlots = baseNodeTvProps({
    type: 'wait',
  });
</script>

<div class={baseNodeTvSlots.waitContainer()}>
  <span class={baseNodeTvSlots.waitTitle()}>{title}</span>
</div>
