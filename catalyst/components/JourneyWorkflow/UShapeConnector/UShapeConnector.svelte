<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import WaitNode from 'Catalyst/components/JourneyWorkflow/Node/WaitNode.svelte';
  import {uShapeConnectorTvProps} from './index';

  export let waitTitle: string = '1 day wait';

  $: uShapeConnectorTvSlots = uShapeConnectorTvProps({});

  $: klass = $$restProps.class;
</script>

<div class={cn(uShapeConnectorTvSlots.base(), klass)}>
  <span class={uShapeConnectorTvSlots.dot()} />
  <span class={uShapeConnectorTvSlots.arrowHead()} />
  <div class={uShapeConnectorTvSlots.waitNodeWrapper()}>
    <WaitNode title={waitTitle} />
  </div>
</div>
