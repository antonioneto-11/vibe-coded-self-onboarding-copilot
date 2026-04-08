<script lang="ts">
  import type {Company} from '../CompanyCard.svelte';
  import FileCertificateIcon from '../icons/FileCertificateIcon.svelte';
  import DollarCircleIcon from '../icons/DollarCircleIcon.svelte';
  import NewsReleaseIcon from '../icons/NewsReleaseIcon.svelte';
  import HideableSpan from '../../ui/HideableSpan.svelte';

  export let company: Company;

  const showPressRelese = company.releaseCount > 0;
  const releaseCount = company.releaseCount || 0;
  const pressReleaseText = 'Press Release' + (releaseCount <= 1 ? '' : 's');
  const portalTarget = `/companies/${company.id}/portal`;
  const isShareholder = company.isShareholder;
</script>

<div class="row">
  {#if !isShareholder}
    <div class="col icon">
      <DollarCircleIcon />
      <div class="field">
        <a href={`${portalTarget}?tab=investments`}>
          <HideableSpan
            txt={'Total Transacted: '}
            visibleOn={['lg']}
          />{company.transactedParsed}
        </a>
      </div>
    </div>
  {/if}
  {#if showPressRelese}
    <div class="col icon">
      <NewsReleaseIcon />
      <div class="field" data-testid="press-release-field">
        {releaseCount}
        <a href={portalTarget}>
          <HideableSpan txt={pressReleaseText} visibleOn={['lg']} />
        </a>
      </div>
    </div>
  {/if}
  <div class="col icon">
    <FileCertificateIcon />
    <div class="field">
      <a href={`${portalTarget}?tab=documents`}>
        <HideableSpan txt={'View My Documents'} visibleOn={['lg']} />
      </a>
    </div>
  </div>
</div>

<style>
  .row {
    margin-top: 1.25rem;
  }

  .col {
    border-right: 1px solid #454443;
    display: inline-flex;
    align-items: center;
  }

  .col:last-child {
    border-right: none;
  }

  @media (max-width: 768px) {
    .col {
      border-right: 0;
      justify-content: center;
    }

    .row {
      padding: 0 0.5rem;
      margin-top: 0.75rem;
    }
  }

  .icon :global(svg) {
    fill: #454443;
  }

  .field {
    padding-left: 0.5rem;
    font-weight: bold;
    font-size: 12px;
    line-height: 0.75rem;
    margin-top: 0.1rem;
    color: #454443;
    white-space: nowrap;
  }
</style>
