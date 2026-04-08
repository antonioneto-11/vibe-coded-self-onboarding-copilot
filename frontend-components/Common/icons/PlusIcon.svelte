<script lang="ts">
  export let width: string = '1rem';
  export let height: string = '1rem';
  export let stroke: string = '#1D2939';
</script>

<svg
  {width}
  {height}
  viewBox="0 0 16 16"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M8.00004 3.33337V12.6667M3.33337 8.00004H12.6667"
    {stroke}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
