<script lang="ts">
  export let direction: string = 'right';
  $: grades = direction === 'left' ? 0 : 180;
</script>

<svg
  data-testid="arrow-icon"
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  viewBox="0 0 20 20"
  fill="none"
  transform="rotate({grades})"
>
  <path
    d="M15.8333 9.99996H4.16663M4.16663 9.99996L9.99996 15.8333M4.16663 9.99996L9.99996 4.16663"
    stroke="#667085"
    stroke-width="1.67"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
