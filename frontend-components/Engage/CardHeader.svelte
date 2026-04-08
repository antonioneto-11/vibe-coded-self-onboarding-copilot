<script lang="ts">
  export let companyName: string = '';
  export let event: Date;
  export let mainTitle: string = '';

  const formatDate = event.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
</script>

<div class="company_container" data-testid="card-header">
  <div
    class="main-title"
    data-testid={mainTitle ? 'main-title-headline' : 'main-title-date'}
  >
    {mainTitle || formatDate}
  </div>
  <div class="company_name_container" data-testid="subtitle">
    {mainTitle ? `${formatDate} - ${companyName}` : companyName}
  </div>
</div>

<style lang="postcss">
  .company_container {
    margin-left: 0.75rem;
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .company_name_container {
    font-style: normal;
    font-weight: normal;
    font-size: 0.75rem;
    line-height: 1.125rem;
    max-width: 12.5rem;
    color: #8c8b89;
  }

  .main-title {
    font-style: normal;
    font-weight: 900;
    font-size: 1rem;
    line-height: 1.25rem;
    color: #2e2e2d;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;
    flex-flow: nowrap;
  }
</style>
