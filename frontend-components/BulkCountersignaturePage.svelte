<script lang="ts">
  import {onMount} from 'svelte';

  import AgreementTab from './BulkCountersignature/AgreementTab.svelte';
  import {iframes, unloadedIframes} from 'Store/bulkCountersignStore';
  import type {Iframe} from 'Store/bulkCountersignStore';

  export let iframesProps: Iframe[];
  export let countersignAlertMessage: string;

  const limitPerPage = 10;

  onMount(() => {
    // Setup initial iframes
    for (let i = 0; i < limitPerPage; i++) {
      if (!iframesProps.length) {
        break;
      }
      const iframe = iframesProps.shift();

      if (!iframe) {
        break;
      }
      iframes.add(iframe);
    }

    // Setup initial unloadedIframes
    unloadedIframes.set(iframesProps);

    // Load the first iframe
    iframes.load($iframes[0].id);
  });

  const loadNextIframe = (index: number) => {
    iframes.load($iframes[index + 1].id);
  };

  window.onmessage = function (e: MessageEvent) {
    $iframes.forEach((frame, index) => {
      if (e.data === `iframe-${frame.id}-ready`) {
        iframes.loaded($iframes[index].id);
        if ($iframes[index + 1]) {
          loadNextIframe(index);
        }
      }

      if (e.data === `iframe-${frame.id}-signed`) {
        iframes.signed(frame.id);
        unloadedIframes.loadNext();
      }

      if (e.data === `iframe-${frame.id}-cancel`) {
        iframes.cancelled(frame.id);
        unloadedIframes.loadNext();
      }

      if (e.data === `iframe-${frame.id}-error`) {
        iframes.error(frame.id);

        if ($iframes[index + 1]) {
          loadNextIframe(index);
        } else {
          unloadedIframes.loadNext();
        }
      }
    });
  };
</script>

<div class="container">
  <div
    class="alert alert-primary mt-2 mb-4"
    data-no-dismiss="true"
    role="alert"
  >
    <i class="fas fa-info-circle mr-2" />
    Click on a row to collapse or expand it. Please do not reload this page.
  </div>
  <div
    class="text-primary font-weight-bold m-2"
    data-testid="countersign-alert-message"
  >
    {countersignAlertMessage}
  </div>
  <div id="accordion" class="accordion">
    {#each $iframes as iframe, index}
      <AgreementTab {iframe} {index} />
    {/each}
  </div>
</div>
