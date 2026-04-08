<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {nodeConnectorTvProps, type NodeConnectorTvProps} from './index';

  type $$Props = NodeConnectorTvProps;

  export let type: NodeConnectorTvProps['type'] =
    nodeConnectorTvProps.defaultVariants.type;

  $: nodeConnectorTvSlots = nodeConnectorTvProps({type});

  $: klass = $$restProps.class;
</script>

<div class={cn(nodeConnectorTvSlots.base(), klass)} />
