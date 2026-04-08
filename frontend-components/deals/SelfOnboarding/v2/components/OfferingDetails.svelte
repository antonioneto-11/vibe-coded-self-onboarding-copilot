<script lang="ts">
  import {formatDealSetupBody} from 'Utility/deals/SelfOnboarding/formatDealSetupBody';
  import {resetOfferingOptions} from 'Utility/deals/SelfOnboarding/resetOfferingOptions';
  import {getOfferingType} from 'Utility/deals/SelfOnboarding/getOfferingType';
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Field from './Field.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Separator from './Separator.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import CheckboxGroup from './CheckboxGroup.svelte';
  import RadioGroup from './RadioGroup.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import OfferingTypeHint from './OfferingTypeHint.svelte';
  import {dealSetupStore} from 'Store/deals/setupStore';
  import {dealSetupValidationSchema} from '../validationSchemas';
  import SaveAndExitModal from './SaveAndExitModal.svelte';
  import {
    createDealSetup,
    updateDealSetup,
  } from 'Utility/deals/SelfOnboarding/Setup';

  export let offeringTypes = [];
  export let raiseKindOptions = [];
  export let raiseConstituentOptions = [];
  export let raiseThresholdOptions = [];
  export let additionalJurisdictionOptions = [];

  let showRaiseConstituents: boolean = false;
  let showRaiseThreshold: boolean = false;
  let suggestedOfferingType = '';
  let isLoading = false;
  let isModalOpen = false;

  onMount(() => {
    if (
      $dealSetupStore.countryCode === 'US' ||
      $dealSetupStore.countryCode === 'CA'
    ) {
      $dealSetupStore.additionalJurisdictions.push(
        $dealSetupStore.countryCode.toLowerCase()
      );
    } else if ($dealSetupStore.countryCode?.length > 0) {
      $dealSetupStore.additionalJurisdictions.push('offshore');
    }
  });

  $: if ($dealSetupStore.raiseKind === 'raising_from_known_people') {
    resetRaiseConstituents();
    resetRaiseThreshold();
  }

  $: $dealSetupStore.isOfferingTypeKnown
    ? onToggleOfferingKnown(true)
    : onToggleOfferingKnown(false);

  $: if (
    !$dealSetupStore.isOfferingTypeKnown &&
    $dealSetupStore.additionalJurisdictions &&
    $dealSetupStore.raiseKind
  ) {
    offeringType();
  }

  $: if (
    $dealSetupStore.raiseKind ||
    $dealSetupStore.raiseConstituents ||
    $dealSetupStore.raiseThreshold
  ) {
    offeringType();
  }

  $: if ($dealSetupStore.raiseKind === 'marketed_raise') {
    showRaiseConstituents = true;
  }

  $: $dealSetupStore.countryCode === 'US' &&
  $dealSetupStore.additionalJurisdictions?.includes('us') &&
  $dealSetupStore.raiseConstituents === 'all_kinds_of_investors'
    ? (showRaiseThreshold = true)
    : resetRaiseThreshold();

  $: disableSaveAndExit =
    !$dealSetupStore.title ||
    (!$dealSetupStore.offeringTypeId && $dealSetupStore.isOfferingTypeKnown);

  const cancel = () => {
    window.location.href = '/';
  };

  const onToggleOfferingKnown = checked => {
    resetOfferingOptions(checked);
    suggestedOfferingType = '';
  };

  const resetRaiseConstituents = () => {
    showRaiseConstituents = false;
    dealSetupStore.updateValues({raiseConstituents: ''});
  };

  const resetRaiseThreshold = () => {
    showRaiseThreshold = false;
    dealSetupStore.updateValues({raiseThreshold: ''});
  };

  const offeringType = async () => {
    try {
      const offeringType = await getOfferingType($dealSetupStore);
      suggestedOfferingType = offeringType;
    } catch (error) {
      console.log(error);
      suggestedOfferingType = '';
    }
  };

  const onSubmit = async () => {
    if ($dealSetupStore.additionalJurisdictions?.length === 0) {
      alerts.add(
        'danger',
        'Please select at least one additional jurisdiction',
        true,
        true
      );
      return;
    }

    $dealSetupStore.state = 'complete';

    isLoading = true;
    try {
      const body = formatDealSetupBody();
      const response = $dealSetupStore.id
        ? await updateDealSetup(body)
        : await createDealSetup(body);

      window.location.href = `${response.redirectUrl}#security-type`;
    } catch (error) {
      console.log(error);
      alerts.add('danger', error.message, true, true);
      isLoading = false;
    }
  };
</script>

<Form schema={dealSetupValidationSchema} id="step-2" on:submit={onSubmit}>
  <div class="mx-4">
    <input
      type="hidden"
      name="deal_setup.issuerCountry"
      value={$dealSetupStore.countryCode}
    />
    <Field label="Offering Name *">
      <Input name="deal_setup.title" bind:value={$dealSetupStore.title} />
    </Field>
    <Separator />
    <Field label="Investor jurisdiction(s)">
      <CheckboxGroup
        name="deal_setup.additionalJurisdictions"
        bind:userSelected={$dealSetupStore.additionalJurisdictions}
        options={additionalJurisdictionOptions}
      />
    </Field>
    <Separator />
    <Field label="Is offering type known?" center>
      <ToggleSwitch
        name="deal_setup.isOfferingTypeKnown"
        label={$dealSetupStore.isOfferingTypeKnown ? 'Yes' : 'No'}
        bind:checked={$dealSetupStore.isOfferingTypeKnown}
      />
    </Field>
    <Separator />
    {#if $dealSetupStore.isOfferingTypeKnown}
      <Field label="Offering type *" center>
        <Select
          newLayout
          placeholder="Select offering type"
          items={offeringTypes}
          name="deal_setup.offeringType"
          labelField="label"
          valueField="value"
          bind:value={$dealSetupStore.offeringTypeId}
          bind:selectedLabel={$dealSetupStore.offeringTypeLabel}
        />
      </Field>
    {:else}
      <Field
        label="Is this a marketed raise or are you raising from people you know?"
      >
        <RadioGroup
          name="deal_setup.raiseKind"
          bind:userSelected={$dealSetupStore.raiseKind}
          options={raiseKindOptions}
        />
      </Field>
      {#if showRaiseConstituents}
        <Separator />
        <Field
          label="Are you raising from high net worth individuals or reaching all investors?"
        >
          <RadioGroup
            name="deal_setup.raiseConstituents"
            bind:userSelected={$dealSetupStore.raiseConstituents}
            options={raiseConstituentOptions}
          />
        </Field>
      {/if}
      {#if showRaiseThreshold}
        <Separator />
        <Field label="How much are you planning to raise?">
          <RadioGroup
            name="deal_setup.raiseThreshold"
            bind:userSelected={$dealSetupStore.raiseThreshold}
            options={raiseThresholdOptions}
          />
        </Field>
      {/if}
    {/if}
    <OfferingTypeHint offeringType={suggestedOfferingType} />
    <div class="button-group">
      <Button
        colorScheme={ButtonColorScheme.GRAY}
        variant={ButtonVariant.OUTLINE}
        type="button"
        on:click={cancel}
      >
        Cancel
      </Button>
      <Button
        colorScheme={ButtonColorScheme.GRAY}
        variant={ButtonVariant.OUTLINE}
        type="button"
        on:click={() => (isModalOpen = true)}
        disabled={disableSaveAndExit}
        disabledTooltipText={'Offering must have a name and type before saving'}
      >
        Save and exit
      </Button>
      <Button type="submit" form="step-2" {isLoading}>Finish</Button>
    </div>
  </div>
</Form>
<SaveAndExitModal isOpen={isModalOpen} on:close={() => (isModalOpen = false)} />

<style lang="scss">
  .button-group {
    display: flex;
    justify-content: flex-end;
    margin: 0 1.5rem;
    padding: 2rem 0 2rem;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }
</style>
