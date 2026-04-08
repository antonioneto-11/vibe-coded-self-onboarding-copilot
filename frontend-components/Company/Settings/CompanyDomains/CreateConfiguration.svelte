<script lang="ts">
  import {validationSchema} from 'Utility/companies/settings/domainConfig/validation';
  import {Button} from 'Catalyst/components/Button';
  import {FormControl} from 'Catalyst/components/FormControl';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import {
    DomainConfigViewState,
    getDomainConfigurationContext,
  } from 'Utility/companies/settings/domainConfig/context';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {createHostname} from 'Utility/companies/domains/createHostname';

  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {alertStore} from 'Store/LocalAlertStore';

  let domain: string = '';
  let subdomain: string = '';
  let disableNextBtn: boolean = true;
  let errorList: Writable<Object> = writable({});

  const {companyId, viewState} = getDomainConfigurationContext();

  const onCancel = () => {
    alertStore.clear();
    $viewState = DomainConfigViewState.CONFIGURED_DOMAINS;
  };

  $: {
    validationSchema
      .validate({domain, subdomain})
      .then(() => (disableNextBtn = false))
      .catch(() => (disableNextBtn = true));
  }

  const handleSubmit = async (event: Event) => {
    event.preventDefault();

    const success = await createHostname(companyId, domain, subdomain);

    if (success) {
      $viewState = DomainConfigViewState.DNS_RECORD;
    }
  };
</script>

<div class="pb-2">
  <LocalAlert />
</div>
<div data-testid="create-domain-configuration">
  <div class="form-content">
    <div class="header">
      <h3 class="heading">Enter your domain name (URL)</h3>
      <div class="description" data-testid="header-description">
        Add your domain name below to redirect the landing pages to your desired
        url.
        <a
          href={'https://knowledgebase.dealmaker.tech/hc/en-us/articles/29681868451348-Dedicated-Domain-Setup'}
          target="_blank"
          class="description-link">Click here to know more about the setup</a
        >
      </div>
    </div>
    <Form
      on:submit={handleSubmit}
      validateOnBlur
      id="domain-configuration-form"
      schema={validationSchema}
      bind:errorList
    >
      <FormControl forName="domain">
        <div class="input-label">Domain name</div>
        <TextInput
          label="mywebsite.com"
          id="domain"
          bind:value={domain}
          name="domain"
          invalid={$errorList['domain']}
        />
      </FormControl>
      <FormControl forName="subdomain">
        <div class="input-label">Subdomain</div>
        <div class="input-label-description">
          Subdomain will be used for all your deals & reservations. We suggest
          using something related to offering such as "invest"
        </div>
        <TextInput
          label="invest"
          id="subdomain"
          bind:value={subdomain}
          name="subdomain"
          invalid={$errorList['subdomain']}
        />
      </FormControl>
      <div class="form-actions">
        <Button
          label="Cancel"
          on:click={onCancel}
          size="md"
          style="filled"
          data-testid="cancel-button"
        />
        <Button
          label="Next"
          type="submit"
          disabled={disableNextBtn}
          size="md"
          style="filled"
          trailingIcon="arrow_forward"
          data-testid="next-button"
        />
      </div>
    </Form>
  </div>
</div>

<style lang="postcss">
  .header {
    color: #677893;
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem; /* 20px */
  }

  .heading {
    color: #354764;
    font-size: 1.125rem; /* 18px */
    font-style: normal;
    font-weight: 500;
    line-height: 1.75rem; /* 28px */
    padding-bottom: 1rem; /* 16px */
  }

  .description {
    color: #667085;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    padding-bottom: 0.5rem; /* 16px */
  }

  .description-link {
    color: var(--Primary-600, #2e9990);
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem; /* 20px */
  }

  .input-label {
    color: #344054;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
    padding-top: 1rem;
  }

  .input-label-description {
    color: #677893;
    font-size: 0.875rem; /* 14px */
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem; /* 20px */
    padding-bottom: 0.3rem;
  }

  .form-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    justify-content: start;
  }
</style>
