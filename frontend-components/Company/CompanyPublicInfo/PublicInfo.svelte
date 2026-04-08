<script lang="ts">
  import {onMount} from 'svelte';
  import {fade} from 'svelte/transition';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import {
    companyPublicInfo,
    publicInfoStore,
  } from 'Store/engage/issuer/CompanyPublicInfoStore';
  import Input from 'Components/Common/Form/Input.svelte';
  import Form from 'Components/Common/Form/Form.svelte';

  onMount(async () => {
    publicInfoStore.getPublicInfo();
  });

  const onSubmit = async () => {
    await publicInfoStore.update($companyPublicInfo);
  };
</script>

<div class="companyinfo-content" in:fade>
  <div class="companyInfo-container">
    <div class="alert-container">
      <LocalAlert />
    </div>
    <Form on:submit={onSubmit}>
      <div class="modal-body text-muted">
        <Input
          class="form-control"
          type="text"
          name="company[primary_industry]"
          label="Primary Industry"
          labelClass="form-label"
          placeholder="Enter the Primary Industry"
          bind:value={$companyPublicInfo.primaryIndustry}
          data-testid="primary_industry"
        />
        <Input
          class="form-control"
          bind:value={$companyPublicInfo.founded}
          placeholder="Enter the date of Founded"
          type="text"
          name="company[founded]"
          maxlength="20"
          labelClass="form-label"
          label="Founded: (Month and date of foundation)"
          data-testid="founded"
        />
        <Input
          class="form-control"
          bind:value={$companyPublicInfo.lastDeal}
          placeholder="Enter the Last Deal"
          type="text"
          name="company[last_deal]"
          id="last_deal"
          maxlength="20"
          labelClass="form-label"
          label="Last deal"
          data-testid="last_deal"
        />
        <Input
          class="form-control"
          bind:value={$companyPublicInfo.companyHq}
          placeholder="Enter the Company HQ (city)"
          type="text"
          name="company[company_hq]"
          id="company_hq"
          maxlength="20"
          labelClass="form-label"
          label="Company HQ (city)"
          data-testid="company_hq"
        />
        <Input
          class="form-control"
          bind:value={$companyPublicInfo.employees}
          placeholder="Enter the number of Employees (ej 1-100, 101-500)"
          type="text"
          name="company[employees]"
          id="employees"
          maxlength="20"
          labelClass="form-label"
          label="Employees (ex 1-100, 101-500)"
          data-testid="employees"
        />
        <div class="buttons">
          <button class="add-publicinfo-button btn" data-testid="submit-button">
            Save Changes
          </button>
        </div>
      </div>
    </Form>
  </div>
</div>

<style lang="postcss">
  .buttons {
    display: flex;
    justify-content: stretch;
  }

  .modal-body {
    padding: 0;
  }

  .add-publicinfo-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 1rem;
    width: 100%;
    height: 2.5rem;
    background: #2e9990;
    border-radius: 0.25rem;
    font-style: normal;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    color: #ffffff;
  }

  .alert-container {
    padding-top: 1.5rem;
  }
</style>
