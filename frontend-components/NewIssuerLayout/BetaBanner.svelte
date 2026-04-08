<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import {toggleNavigationBeta} from 'Utility/toggleNavigationBeta';

  export let currentUserID = null;
  const redirectURL = '/v2/home';
</script>

<CatalystApp>
  <div
    id="beta-banner"
    class="fixed bottom-0 z-[1111] flex w-full p-1.5 px-4 justify-center items-center bg-[#408d85] shadow-md"
  >
    <p class="m-0 text-white text-sm leading-5 mr-3">
      Try our new navigation, we've made everything simpler.
    </p>
    <Button
      style="tonal"
      size="xs"
      leadingIcon="sync_alt"
      label="Switch to Beta UI"
      on:click={() => toggleNavigationBeta(currentUserID, redirectURL)}
    />
  </div>
</CatalystApp>

<style>
  p {
    font-family: Inter;
    font-style: normal;
    font-weight: 500;
  }

  /* Hide beta banner when any modal is open */
  :global(body:has(.modal-backdrop.show)) #beta-banner {
    z-index: 10;
  }
</style>
