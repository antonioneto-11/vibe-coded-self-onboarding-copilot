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
    d="M7 10V20H21V10C21 8.89543 20.1046 8 19 8H14.2692L15.8196 3.35C16.1623 2.47 15.8 1.5 15 1.5C14.2 1.5 13.5 2.2 13.5 3V4C13.5 5.1 12.6 6 11.5 6H7Z"
    stroke={color}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  />
  <path
    d="M7 10H4C2.89543 10 2 10.8954 2 12V18C2 19.1046 2.89543 20 4 20H7V10Z"
    stroke={color}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
  />
</svg>
