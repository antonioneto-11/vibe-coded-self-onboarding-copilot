<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';
  import {createEventDispatcher} from 'svelte';
  const dispatch = createEventDispatcher();

  export let index: number = 0;

  const onClick = (event: Event) => {
    dispatch('click', event);
  };
</script>

<tr
  data-testid="table-body"
  on:click={onClick}
  class={$$props.class}
  class:new-style={$newStyleStore}
  class:odd={index % 2 !== 0}
  class:even={index % 2 === 0}
>
  <slot />
</tr>

<style>
  tr :global(td) {
    padding: 16px 24px 16px 24px !important;
  }

  .new-style:hover {
    cursor: pointer;
    background-color: #f6f7f9;
  }
</style>
