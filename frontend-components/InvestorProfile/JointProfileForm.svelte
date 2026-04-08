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
  import {primaryJointValidationSchema} from 'Utility/validations/schemas';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {addTinToSchema} from 'Utility/checkoutFlow/contactInformation/tinMask';

  let formEl: SvelteComponentTyped;

  const callback = async (): Promise<void> => {
    steps.push(InvestorProfileSteps.CREATE_JOINT_SECONDARY);
    formEl.scrollToTop();
  };

  $entity.email = $userEmail;

  $: validationSchema = addTinToSchema(
    primaryJointValidationSchema($entity.countryCode || 'US'),
    $entity.countryCode
  );
</script>

<div data-testid="joint-profile-primary-container">
  <Header />

  <Form
    bind:this={formEl}
    store={entity}
    formGroupName="Personal information"
    formId="joint-profile-primary-form"
    formGroupDescription="For registering and delivering securities"
    {validationSchema}
    {callback}
    submitButtonLabel="Continue"
    continueArrow
  />

  <div class="row mb-4">
    <div class="col-12">
      <NavigationButton backward>
        <div>Back</div>
      </NavigationButton>
    </div>
  </div>
</div>
