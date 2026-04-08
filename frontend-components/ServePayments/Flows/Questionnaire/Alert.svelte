<script lang="ts">
  export let success;
  export let title;
  export let paragraphs: Array<string>;
</script>

<div class="card p-1" class:success data-testid="alert-card">
  <div class="card-body">
    <h4 class="font-weight-bold" data-testid="alert-title">{title}</h4>
    {#each paragraphs as paragraph, index}
      <p data-testid="alert-paragraph-{index}">{paragraph}</p>
    {/each}
  </div>
</div>

<style>
  .card {
    background-color: #d6d8d9;
    color: #1b1e21;
  }

  .card.success {
    background-color: #d4edda;
    color: #155724;
  }
</style>
