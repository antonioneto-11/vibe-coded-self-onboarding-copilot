<script lang="ts">
  export let text: string;
  export let href: string;
</script>

<a class="link" {href} target="_blank" rel="noopener noreferrer">
  {text}
</a>

<style lang="postcss">
  .link {
    color: #2e9990;
    text-decoration: none;
    font-family: 'Inter', sans-serif;
    font-weight: 500;
  }
</style>
