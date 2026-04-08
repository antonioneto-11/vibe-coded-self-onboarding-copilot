<script lang="ts">
  import {skeletonLoaderTvProps} from '.';
  import {cn} from 'Catalyst/cn';

  $: skeletonLoaderTvSlots = skeletonLoaderTvProps();
  $: klass = $$restProps.class;
</script>

<div {...$$restProps} class={cn(skeletonLoaderTvSlots.base(), klass)} />
