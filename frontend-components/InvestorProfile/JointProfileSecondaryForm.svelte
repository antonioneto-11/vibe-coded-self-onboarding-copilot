<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import NavigationButton from './NavigationButton.svelte';
  import {
    steps,
    InvestorProfileSteps,
  } from 'Store/investorProfile/currentStepStore';
  import {entity} from 'Store/investorProfile/entityStore';
  import Header from 'Components/InvestorProfile/Header.svelte';
  import Form from 'Components/InvestorProfile/Form.svelte';
  import {secondaryJointValidationSchema} from 'Utility/validations/schemas';
  import {addTinToSchema} from 'Utility/checkoutFlow/contactInformation/tinMask';

  let formEl: SvelteComponentTyped;

  $: jointHolder = $entity.jointHolder;

  const callback = async (): Promise<void> => {
    steps.push(InvestorProfileSteps.EXEMPTION_STATUS);
    if (formEl) formEl.scrollToTop();
  };

  $: validationSchema = addTinToSchema(
    secondaryJointValidationSchema($jointHolder.countryCode || 'US'),
    $jointHolder.countryCode
  );
</script>

<div data-testid="joint-profile-secondary-container">
  <Header />

  <Form
    bind:this={formEl}
    store={$entity.jointHolder}
    formGroupName="Personal information"
    formId="joint-profile-secondary-form"
    formGroupDescription="For registering and delivering securities"
    {validationSchema}
    {callback}
    submitButtonLabel="Continue"
    continueArrow
    contactInformation={false}
    holdingType
  />

  <div class="row mb-4">
    <div class="col-12">
      <NavigationButton backward>
        <div>Back</div>
      </NavigationButton>
    </div>
  </div>
</div>
