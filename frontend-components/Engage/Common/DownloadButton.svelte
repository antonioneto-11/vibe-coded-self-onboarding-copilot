<script lang="ts">
  import DownloadLight from 'Components/Common/icons/DownloadLight.svelte';

  export let url: string;
  export let label: string;
  export let name: string = '';
</script>

<a
  class="footer-button"
  href={url}
  target="_new"
  data-testId="{name}-download-button"
>
  <div class="document-button-icon">
    <DownloadLight />
  </div>
  {label}
</a>

<style lang="postcss">
  .footer-button {
    background: #ffffff;
    color: #262626;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.875rem;
    line-height: 1.375rem;
    border: 1px solid #d9d9d9;
    box-sizing: border-box;
    border-radius: 0.25rem;
    margin-right: 0.625rem;
    margin-bottom: 0.625rem;
    padding: 0.313rem 1rem;
    transition: background 0.18s ease-in-out;
    width: 100%;

    @media screen and (min-width: 768px) {
      margin-bottom: 0;
      width: unset;
    }

    &:focus {
      outline: none;
    }

    &:hover {
      background: #f5f5f5;
    }

    &:nth-child(even) {
      margin-right: 0;
    }
  }

  .document-button-icon {
    margin-right: 0.635rem;
  }
</style>
