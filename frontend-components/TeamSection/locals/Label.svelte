<script lang="ts">
  export let text = '';
  export let description = '';
  export let link: {text: string; href: string} = null;
</script>

<div data-testid="label" class="label-container">
  <div class="text font-weight-bold">
    {text}
  </div>
  {#if description}
    <div class="description" data-testid="description">
      {description}
      {#if link}
        <a
          class="link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.text}
        </a>
      {/if}
    </div>
  {/if}
</div>

<style lang="postcss">
  .text {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.4285714;
  }

  .description {
    color: #667085;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4285714;

    & > .link {
      color: #2e9990;
      text-decoration: none;
      font-weight: 500;
    }
  }
</style>
