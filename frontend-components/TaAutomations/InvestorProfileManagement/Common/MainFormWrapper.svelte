<script lang="ts">
  import * as yup from 'yup';

  import {
    INVESTOR_PROFILE_ITEMS,
    InvestorProfileLabels,
    NEW_PROFILE_TITLES,
  } from 'Utility/taAutomations/investorProfiles';

  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {entity, selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {actionButtonsVisible} from 'Store/taAutomations/investorProfileManagement';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';

  const profileTypeSelectorSchema = yup.object().shape({
    profileType: yup.string().required('Investor type is required'),
  });

  const resetEntity = e => {
    actionButtonsVisible.set(false);
    entity.update(current => {
      return {
        ...defaultEntity(),
        email: current.email,
        type: e.detail.value,
        usAccreditedCategory: null,
      };
    });
  };

  $: title = NEW_PROFILE_TITLES[$entity.type] || 'New profile';
</script>

<div
  class="min-h-full p-6 rounded-2xl w-full !border !border-[#eaecf0] flex-col justify-start items-start gap-6 inline-flex"
>
  <h2
    class="font-medium text-[#1d2939] text-base leading-5"
    data-testid="profile-form-title"
  >
    {title}
  </h2>

  <Form class="w-full" schema={profileTypeSelectorSchema} id="profile-type">
    <FormRow label="Investor Type*">
      <Select
        disabled={!!$selectedProfileId}
        emitChange
        name="profile-type"
        items={INVESTOR_PROFILE_ITEMS}
        labelField="label"
        valueField="value"
        bind:value={$entity.type}
        bind:selectedLabel={InvestorProfileLabels[$entity.type]}
        placeholder="Select an investor type"
        newLayout
        on:change={e => resetEntity(e)}
      />
    </FormRow>
  </Form>

  <slot />
</div>
