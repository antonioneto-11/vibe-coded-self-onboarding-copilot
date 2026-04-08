<script lang="ts">
  import {windowInnerWidth} from 'Store/windowInnerWidth';

  const MAX_BLOB_WIDTH = 819;
  const MAX_BLOB_HEIGHT = 164;
  const MAX_SCREEN_WIDTH = 1440;

  $: multiplier = $windowInnerWidth / MAX_SCREEN_WIDTH;
  $: width = MAX_BLOB_WIDTH * multiplier;
  $: height = MAX_BLOB_HEIGHT * multiplier;
</script>

<div class="blob-container">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 819 164"
    {width}
    {height}
    fill="none"
    class="blob"
  >
    <path
      d="M401.147 2.55458C538.969 13.546 669.421 79.7616 753.874 189.506C829.727 288.074 819.444 418.656 817.144 543.128C814.907 664.11 825.111 797.064 741.039 883.883C656.256 971.436 522.563 964.145 401.147 972.717C265.25 982.311 113.297 1024.27 9.75885 935.509C-97.2885 843.736 -96.0364 684.282 -99.9376 543.128C-103.996 396.295 -112.289 235.984 -12.5482 128.383C89.431 18.3674 251.812 -9.35492 401.147 2.55458Z"
      clip-rule="evenodd"
      fill-opacity="0.05"
      fill-rule="evenodd"
      fill="#1570ef"
    />
  </svg>
</div>

<style lang="postcss">
  .blob-container {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: -1;
  }

  .blob {
    max-height: 164px; /* Same as MAX_BLOB_HEIGHT */
  }
</style>
