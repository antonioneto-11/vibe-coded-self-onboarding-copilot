<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import Connector from 'Catalyst/components/JourneyWorkflow/NodeConnector/NodeConnector.svelte';
  import NodeRenderer from 'Catalyst/components/JourneyWorkflow/Node/NodeRenderer.svelte';
  import UShapeConnector from 'Catalyst/components/JourneyWorkflow/UShapeConnector/UShapeConnector.svelte';
  import {journeyWorkflowTvProps, type JourneyWorkflowProps} from '.';

  export let workflowData: JourneyWorkflowProps['workflowData'] = [];
  export let showInfiniteLoop: JourneyWorkflowProps['showInfiniteLoop'] = false;
  export let onEditNode: JourneyWorkflowProps['onEditNode'];
  export let onPreviewNode: JourneyWorkflowProps['onPreviewNode'] = undefined;
  export let isEditable: JourneyWorkflowProps['isEditable'] = false;
  export let alignment: JourneyWorkflowProps['alignment'] =
    journeyWorkflowTvProps.defaultVariants.alignment;

  $: journeyWorkflowTvSlots = journeyWorkflowTvProps({alignment});

  $: klass = $$restProps.class;
</script>

<div {...$$restProps} class={cn(journeyWorkflowTvSlots.base(), klass)}>
  {#each workflowData as item, index}
    {#if item.type !== 'wait' && index > 0}
      <Connector type="end" />
    {/if}
    <NodeRenderer
      nodeData={item}
      onEdit={() => onEditNode(item)}
      onPreview={() => onPreviewNode?.(item)}
      {isEditable}
    />
    {#if item.type !== 'wait' && index < workflowData.length - 1}
      <Connector type="start" />
    {/if}
  {/each}

  {#if showInfiniteLoop}
    <UShapeConnector />
  {/if}
</div>
