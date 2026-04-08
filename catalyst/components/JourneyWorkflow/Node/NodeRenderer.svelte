<script lang="ts">
  import TriggerNode from './TriggerNode.svelte';
  import EmailNode from './EmailNode.svelte';
  import WaitNode from './WaitNode.svelte';

  export let nodeData;
  export let onEdit: () => void;
  export let onPreview: () => void = () => {};
  export let isEditable: boolean = false;

  const componentMap = {
    trigger: TriggerNode,
    email: EmailNode,
  };

  let nodeType: string;
  let nodeProps: Record<string, unknown>;
  $: ({type: nodeType, ...nodeProps} = nodeData);
</script>

{#if nodeType === 'wait'}
  <WaitNode title={String(nodeProps.title ?? '')} />
{:else}
  <svelte:component
    this={componentMap[nodeType]}
    {onEdit}
    {onPreview}
    {isEditable}
    type={nodeType}
    {...nodeProps}
  />
{/if}
