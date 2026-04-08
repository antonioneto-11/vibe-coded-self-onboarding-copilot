<script lang="ts">
  import {onMount} from 'svelte';
  import {getContext} from 'svelte';
  import {
    companyPublicInfo,
    publicInfoStore,
  } from 'Store/engage/issuer/CompanyPublicInfoStore';
  import {currentCompany} from 'Store/companiesStore';
  import type {GetContextModal} from 'Types/event';

  export let message: string = '';
  export let hasForm: boolean = false;

  const {close} = getContext('simple-modal') as GetContextModal;

  onMount(async () => {
    publicInfoStore.getPublicInfo();
  });

  const _close = () => {
    close();
  };

  const savePublicInfo = async () => {
    await publicInfoStore.update($companyPublicInfo);
    location.reload();
  };

  const _submit = () => {
    savePublicInfo();
    close();
  };
</script>

<form class="mt-3" on:submit|preventDefault={_close}>
  <div class="title">
    <div class="message">{message}</div>
    <div class="company">{$currentCompany.name}</div>
  </div>
  <div class="modal-body text-muted">
    {#if hasForm}
      <div class="form-group">
        <label for="primary_industry" data-testid="primary_industry"
          >Primary Industry</label
        >
        <input
          class="form-control"
          bind:value={$companyPublicInfo.primaryIndustry}
          placeholder="Enter the Primary Industry"
          type="text"
          name="company[primary_industry]"
          id="primary_industry"
          maxlength="20"
        />
      </div>
      <div class="form-group">
        <label for="founded" data-testid="founded"
          >Founded: (Month and date of foundation)</label
        >
        <input
          class="form-control"
          bind:value={$companyPublicInfo.founded}
          placeholder="Enter the date of Founded"
          type="text"
          name="company[founded]"
          id="founded"
          maxlength="20"
        />
      </div>
      <div class="form-group">
        <label for="last_deal" data-testid="last_deal">Last deal</label>
        <input
          class="form-control"
          bind:value={$companyPublicInfo.lastDeal}
          placeholder="Enter the Last Deal"
          type="text"
          name="company[last_deal]"
          id="last_deal"
          maxlength="20"
        />
      </div>
      <div class="form-group">
        <label for="company_hq" data-testid="company_hq"
          >Company HQ (city)</label
        >
        <input
          class="form-control"
          bind:value={$companyPublicInfo.companyHq}
          placeholder="Enter the Company HQ (city)"
          type="text"
          name="company[company_hq]"
          id="company_hq"
          maxlength="20"
        />
      </div>
      <div class="form-group">
        <label for="employees" data-testid="employees"
          >Employees (ex 1-100, 101-500)</label
        >
        <input
          class="form-control"
          bind:value={$companyPublicInfo.employees}
          placeholder="Enter the number of Employees (ej 1-100, 101-500)"
          type="text"
          name="company[employees]"
          id="employees"
          maxlength="20"
        />
      </div>
    {/if}
  </div>
  <div class="modal-footer text-right">
    <div class="buttons button">
      <button on:click={_close} class="btn btn-link"> Cancel </button>
      <button
        on:click={_submit}
        class="btn btn-primary"
        data-testid="submit-button"
      >
        Save Changes
      </button>
    </div>
  </div>
</form>

<style lang="postcss">
  input {
    width: 100%;
  }

  .buttons {
    display: flex;
    justify-content: space-between;
  }

  .title {
    font-size: calc(1.3rem + 0.6vw);
    font-weight: 700 !important;

    & .company {
      color: #000000 !important;
    }
    & .message {
      color: #857f7a !important;
    }
  }
  label {
    font-weight: bold;
  }
</style>
