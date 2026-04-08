<script lang="ts">
  import {windowInnerWidth} from 'Store/windowInnerWidth';
  import {isGogglesNotificationPresent} from 'Utility/isGogglesNotificationPresent';

  const MAX_BLOB_WIDTH = 311;
  const MAX_BLOB_HEIGHT = 544;
  const MAX_SCREEN_WIDTH = 1440;

  const baseTopDistance = isGogglesNotificationPresent() ? '-2rem' : '-1rem';

  $: multiplier = $windowInnerWidth / MAX_SCREEN_WIDTH;
  $: width = MAX_BLOB_WIDTH * multiplier;
  $: height = MAX_BLOB_HEIGHT * multiplier;
</script>

<div class="blob-container" style={`top: ${baseTopDistance};`}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 311 544"
    {width}
    {height}
    fill="none"
    class="blob"
  >
    <path
      d="M-56.4947 -196.348C39.9858 -178.988 123.139 -128.437 189.156 -55.8791C251.589 12.7394 283.982 97.9395 295.112 190.094C308.24 298.8 336.853 429.208 256.742 503.742C177.153 577.791 51.5502 528.632 -56.4947 517.226C-147.42 507.626 -234.134 495.035 -309.98 443.911C-408.726 377.351 -522.499 307.706 -541.817 190.094C-563.025 60.9677 -512.057 -82.1941 -409.768 -163.643C-313.544 -240.262 -177.496 -218.119 -56.4947 -196.348Z"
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
    left: 0;
    z-index: -1;
  }

  .blob {
    max-height: 544px; /* Same as MAX_BLOB_HEIGHT */
  }
</style>
