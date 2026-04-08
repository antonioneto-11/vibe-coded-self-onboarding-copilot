<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';

  import NavigationButton from 'Components/InvestorProfile/NavigationButton.svelte';
  import Header from 'Components/InvestorProfile/Header.svelte';
  import Form from 'Components/InvestorProfile/Form.svelte';

  import {entity} from 'Store/investorProfile/entityStore';
  import {
    steps,
    InvestorProfileSteps,
  } from 'Store/investorProfile/currentStepStore';
  import {individualValidationSchema} from 'Utility/validations/schemas';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {addTinToSchema} from 'Utility/checkoutFlow/contactInformation/tinMask';

  let formEl: SvelteComponentTyped;

  const callback = async (): Promise<void> => {
    steps.push(InvestorProfileSteps.EXEMPTION_STATUS);
    if (formEl) formEl.scrollToTop();
  };

  $entity.email = $userEmail;

  $: validationSchema = addTinToSchema(
    individualValidationSchema($entity.countryCode || 'US'),
    $entity.countryCode
  );
</script>

<div data-testid="individual-profile-form-container">
  <Header />

  <Form
    store={entity}
    formGroupName="Personal information"
    formId="individual-profile-form"
    formGroupDescription="Person the securities will be registered to"
    {validationSchema}
    submitButtonLabel="Continue"
    continueArrow
    {callback}
    bind:this={formEl}
  />

  <div class="row mb-4">
    <div class="col-12">
      <NavigationButton backward>
        <div>Back</div>
      </NavigationButton>
    </div>
  </div>
</div>
