<script lang="ts">
  export let title = '';
  export let transactionsCount: number;
</script>

<div class="wrapper">
  <h5 class="title">{title}</h5>
  <span class="body" class:visible={!transactionsCount}><slot /></span>
</div>

<style>
  .wrapper {
    display: flex;
  }

  .title {
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    color: #8c8b89;
  }

  .body {
    font-style: normal;
    font-weight: 600;
    font-size: 20px;
    line-height: 27px;
    color: #2e2e2d;
    margin-left: 6px;
    margin-top: -3px;
  }
  .visible {
    display: none;
  }
  @media (max-width: 400px) {
    .title {
      font-style: normal;
      font-weight: 600;
      font-size: 0.75rem;
      line-height: 1.125rem;
      color: #8c8b89;
    }
    .body {
      font-style: normal;
      font-weight: 600;
      font-size: 1.125rem;
      line-height: 1.5625rem;
      color: #2e2e2d;
      margin-left: 0.375rem;
      margin-top: -0.1875rem;
    }
  }
</style>
