<script lang="ts">
  import {iframes, unloadedIframes} from 'Store/bulkCountersignStore';
  import type {Iframe} from 'Store/bulkCountersignStore';

  export let iframe: Iframe;
  export let index: number;

  const statuses: {[key: string]: string} = {
    waiting: 'Waiting',
    loading: 'Loading',
    loaded: 'Loaded',
    signed: 'Complete',
    cancelled: 'Cancelled',
    error: 'Error',
  };

  $: src = ['waiting', 'signed', 'cancelled', 'error'].includes(iframe.state)
    ? undefined
    : iframe.url;

  const cancelCountersign = () => {
    iframes.cancelled(iframe.id);
    unloadedIframes.loadNext();
  };

  // Disable iframe popup "Changes you're made may not be saved"
  window.onbeforeunload = null;
</script>

<div data-testid="agreement-tab-{iframe.id}" class="card">
  <div class="card-header" id="heading-{iframe.id}">
    <h2 class="mb-0 d-flex">
      <button
        class="btn btn-link btn-block text-left"
        aria-controls="collapse-{iframe.id}"
        aria-expanded="false"
        data-target="#collapse-{iframe.id}"
        data-toggle="collapse"
        type="button"
      >
        Agreement for {iframe.full_name}
        <span
          class="alert-warning badge badge-pill"
          class:alert-warning={iframe.state === 'waiting'}
          class:alert-info={iframe.state === 'loading'}
          class:alert-primary={iframe.state === 'loaded'}
          class:alert-success={iframe.state === 'signed'}
          class:alert-danger={['cancelled', 'error'].includes(iframe.state)}
          id="label-{iframe.id}"
        >
          {statuses[iframe.state]}
        </span>
      </button>
      <button
        on:click={cancelCountersign}
        class="btn btn-link"
        id="sign-{iframe.id}">Cancel</button
      >
    </h2>
  </div>
  <div
    class="collapse"
    aria-labelledby="#heading-{iframe.id}"
    data-parent="#accordion"
    id="collapse-{iframe.id}"
    class:show={index === 0}
  >
    <div class="card-body">
      <iframe
        title="Dropbox Sign"
        frameborder="0"
        {src}
        id="iframe-{iframe.id}"
        data-iframe_id={iframe.id}
      />
    </div>
  </div>
</div>

<style>
  iframe {
    width: 100%;
    height: 100vh;
  }
</style>
