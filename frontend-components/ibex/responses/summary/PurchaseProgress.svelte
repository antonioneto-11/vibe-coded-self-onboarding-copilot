<script lang="ts">
  export let summary = null;
</script>

<div id="purchase-progress-section" data-testid="purchase-progress-component">
  <div class="row">
    <div class="col-sm1">
      {#if summary.logo}
        <div class="image mx-auto mb-3">
          <img
            src={summary.logo}
            alt="Logo"
            class="logo"
            data-testid="company-logo"
          />
        </div>
      {/if}
    </div>

    <div class="col-sm-3">
      <h5 class="font-weight-bold">{summary.companyName}</h5>
      {#if summary.raiseType}
        <p class="font-weight-bold text-neutral">{summary.raiseType}</p>
      {/if}
      {summary.dateCompleted ? 'Completed' : 'In Progress'}
    </div>

    <div class="col-sm8">transaction cards bar goes here</div>
  </div>
</div>

<style>
  #purchase-progress-section {
    background: white;
    border-radius: 4px;
  }

  .image {
    height: 4vmax;
    width: auto;
  }
</style>
