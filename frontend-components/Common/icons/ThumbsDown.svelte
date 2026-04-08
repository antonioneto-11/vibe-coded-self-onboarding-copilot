<script lang="ts">
  export let color: string = '#6b7280';
  export let size: number = 16;
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="M17 14V4H3V14C3 15.1046 3.89543 16 5 16H9.73077L8.18039 20.65C7.83774 21.53 8.2 22.5 9 22.5C9.8 22.5 10.5 21.8 10.5 21V20C10.5 18.9 11.4 18 12.5 18H17Z"
    stroke={color}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  />
  <path
    d="M17 14H20C21.1046 14 22 13.1046 22 12V6C22 4.89543 21.1046 4 20 4H17V14Z"
    stroke={color}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  />
</svg>
