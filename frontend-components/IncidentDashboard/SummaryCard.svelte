<script>
  import {Card} from 'Catalyst/components/Card';
  import {Icon} from 'Catalyst/components/Icon';

  export let icon;
  export let title;
  export let value = '--';
  export let subtitle;
</script>

<Card>
  <div class="card-content">
    <Icon name={icon} />
    <div class="card-text">
      <span class="card-title">{title}</span>
      <span class="card-main">{value}</span>
      <span class="card-small">{subtitle}</span>
    </div>
  </div>
</Card>

<style lang="scss">
  .card-content {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }

  .card-text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .card-title {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text-secondary, #667085);
  }

  .card-main {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text-primary, #101828);
  }

  .card-small {
    font-size: 0.75rem;
    color: var(--color-text-tertiary, #98a2b3);
  }
</style>
