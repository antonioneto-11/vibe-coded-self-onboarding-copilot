<script lang="ts">
  import type {CompanyDeal} from 'Store/engage/issuer/CompanyDealsStore';
  import {getElementById} from 'Utility/document';

  export let deals: Array<CompanyDeal> = [];
  const exportFileLabel: string = '';
  let dealId: string = '';

  const validateValues = (event: Event) => {
    const dealId: HTMLInputElement = <HTMLInputElement>getElementById('dealId');
    const form = <HTMLFormElement>getElementById('referenceFileForm');
    const label: HTMLElement = getElementById('exportFileLabel');

    if (dealId.value === '') {
      event.preventDefault();
    } else {
      form.submit();
      dealId.value = '';
      label.innerText = 'Select a deal...';
    }
  };
</script>

<div class="input-group js-company-selector mb-3">
  <div class="input-group-prepend">
    <span class="input-group-text">
      <i class="far fa-file" />
    </span>
  </div>
  <input
    type="hidden"
    name="dealId"
    id="dealId"
    class="-js-company-selector-field"
    data-testid="input-id"
    bind:value={dealId}
  />
  <label
    for="dealId"
    id="exportFileLabel"
    class="form-control text-truncate -js-company-selector-name"
    >{exportFileLabel || 'Select a deal...'}</label
  >
  <div class="input-group-append">
    <button class="btn btn-neutral dropdown-toggle" data-toggle="dropdown" />
    <div class="dropdown-menu">
      <ul
        class="dropdown-menu w-100 border-0 position-static show dropdown-container"
        data-testid="dropdown-deals"
      >
        {#each deals as d}
          <li
            class="dropdown-deal dropdown-item border-bottom -js-company-selector-company"
            data-name={d.title}
            data-id={d.id}
          >
            {d.title}
          </li>
        {/each}
      </ul>
    </div>
  </div>
</div>
<div class="footer">
  <button
    class="btn btn-primary"
    data-dismiss="modal"
    id="submitExportFilebyDeal"
    data-testid="submit-button"
    type="button"
    on:click={validateValues}>Get file</button
  >
  <button class="btn btn-outline-primary" data-dismiss="modal" type="button"
    >Cancel</button
  >
</div>

<style>
  .dropdown-container {
    height: 300px;
    overflow-y: scroll;
  }
  .dropdown-deal {
    cursor: pointer;
  }
  .footer {
    text-align: right;
  }
</style>
