<script lang="ts">
  import BaseNode from './BaseNode.svelte';

  export let onEdit: () => void;
  export let onPreview: () => void = () => {};
  export let isEditable: boolean = false;
  export let customized: boolean | undefined = undefined;

  $: warningTooltip =
    customized === false ? 'This email is using the standard template' : '';
</script>

<BaseNode
  {...$$restProps}
  {onEdit}
  {onPreview}
  {isEditable}
  showActionButton={true}
  {warningTooltip}
  leadingIcon="mail"
/>
