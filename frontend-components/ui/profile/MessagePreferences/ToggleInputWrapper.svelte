<script lang="ts">
  import ToggleComponent from 'Components/Ttw/Common/ToggleComponent.svelte';

  export let name: string = '';
  export let title: string = '';
  export let subText: string = '';
  export let isChecked: boolean = true;
</script>

<input
  type="hidden"
  {name}
  value={isChecked ? '1' : '0'}
  data-testid="input-{name}"
/>

<ToggleComponent
  bind:isChecked
  {title}
  {subText}
  {name}
  on:toggle
  size="20dp"
/>
