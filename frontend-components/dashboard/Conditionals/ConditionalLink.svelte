<script lang="ts">
  export let condition: boolean;
  export let link: string;
  export let target = '';
</script>

<div class="cond-link" data-testid="conditional-link">
  {#if condition}
    <a href={link} {target}>
      <slot />
    </a>
  {:else}
    <slot />
  {/if}
</div>
