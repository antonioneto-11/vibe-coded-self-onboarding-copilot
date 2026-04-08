<script lang="ts">
  export let title = '';
</script>

<div class="outer-container">
  <div class="title">{title}</div>
  <slot />
</div>

<style>
  .outer-container {
    border: 1px solid #eaecf5;
    border-radius: 16px;
    padding: 1.5rem 1.5rem 2.5rem;
  }

  .title {
    border-bottom: 1px solid #ecf1fb;
    color: #354764;
    font-family: Inter, sans-serif;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
    padding-bottom: 1.125rem;
    padding-top: 0.375rem;
  }
</style>
