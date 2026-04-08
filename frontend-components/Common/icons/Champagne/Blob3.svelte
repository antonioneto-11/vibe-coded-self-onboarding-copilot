<script lang="ts">
  import {windowInnerWidth} from 'Store/windowInnerWidth';
  import {isGogglesNotificationPresent} from 'Utility/isGogglesNotificationPresent';

  const MAX_BLOB_WIDTH = 456;
  const MAX_BLOB_HEIGHT = 858;
  const MAX_SCREEN_WIDTH = 1440;
  const TOP_MULTIPLIER = 45; /* Used to offset the top distance as the screen width lowers. */

  const baseTopDistance = isGogglesNotificationPresent() ? '-2rem' : '-1rem';

  $: multiplier = $windowInnerWidth / MAX_SCREEN_WIDTH;
  $: width = MAX_BLOB_WIDTH * multiplier;
  $: height = MAX_BLOB_HEIGHT * multiplier;
  $: top = Math.max(TOP_MULTIPLIER - TOP_MULTIPLIER * multiplier, 0);
</script>

<div class="blob-container" style={`top: calc(${baseTopDistance} + ${top}%);`}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 456 858"
    {width}
    {height}
    fill="none"
    class="blob"
  >
    <path
      d="M488.974 13.9901C604.314 18.1952 720.776 10.5705 816.361 75.2441C934.04 154.866 1078.85 261.356 1063.27 402.563C1047.78 542.925 873.668 594.309 751.301 664.836C669.889 711.758 580.374 711.734 488.974 733.56C341.486 768.78 183.737 919.843 62.0134 829.435C-56.8655 741.14 29.1761 549.948 43.3273 402.563C55.3923 276.907 41.6502 133.438 136.806 50.4687C229.27 -30.1532 366.369 9.52008 488.974 13.9901Z"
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
    right: 0;
    z-index: -1;
  }

  .blob {
    max-height: 858px; /* Same as MAX_BLOB_HEIGHT */
  }
</style>
