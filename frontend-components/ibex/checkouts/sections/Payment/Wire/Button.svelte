<script lang="ts">
  export let onClick = () => {};
  export let buttonName: string;
  export let testId: string = '';
</script>

<div>
  <button
    type="button"
    data-testid={testId}
    class="btn btn-outline-primary btn-block"
    on:click={onClick}
  >
    {buttonName}
  </button>
</div>
