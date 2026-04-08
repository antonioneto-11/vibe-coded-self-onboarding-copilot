<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';

  export let deal_title: string;
  export let deal_kind: string;
  export let deal_status: string;
  export let company_name: string = '';
  export let company_url: string = '';

  const getBadgeType = () => {
    switch (deal_status.toLowerCase()) {
      case 'active':
        return 'success';
      case 'setting up':
      case 'amending':
        return 'orange';
      case 'close':
      case 'ending':
        return 'red';
      default:
        return 'blue';
    }
  };
</script>

<div class="wrapper">
  <div class="title-wrapper">
    <h4>{deal_title}</h4>
    <p>{deal_kind}</p>
    <div>
      <Badge text={deal_status} type={getBadgeType()} />
    </div>
  </div>
  <div>
    <a href={company_url} target="_blank" data-testid="company-link"
      >{company_name}</a
    >
  </div>
</div>

<style lang="scss">
  .wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1.5rem 1rem;
    border-bottom: 1px solid #eaecf0;
  }

  .title-wrapper {
    display: flex;
    align-items: center;

    & > * {
      margin-right: 0.75rem;
      margin-bottom: 0px;
    }
  }
</style>
