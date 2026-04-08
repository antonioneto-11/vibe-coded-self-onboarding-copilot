<script lang="ts">
  import {onMount} from 'svelte';
  import {get} from 'svelte/store';

  import {deal, dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entity, selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {
    EntitySubTypes,
    EntityTypes,
  } from 'Store/investorProfile/profilesStore';
  import {sectionsStore} from 'Store/ibex/checkouts/sectionsStore';

  import {
    ENTITY_TYPES,
    labelByEntityType,
    SelectItems,
  } from 'Utility/checkoutFlow/contactInformation/selectEntity';
  import {prefillProfiles} from 'Utility/checkoutFlow/contactInformation/prefillProfiles';

  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';

  let trigger;
  let rootElement: HTMLElement;

  $: selectedLabel = labelByEntityType($entity.type);
  $: currentEntity = {
    value: $entity.type,
    label: selectedLabel,
  };
  $: tooltipText = `If the purchase is for the individual investing, select "Myself/an individual". If the purchase is being made with another person, select "Joint". If the purchase is being made by a company, limited partnership, syndicate, or unincorporated organization, select "Corporation". If the purchase is being made using an IRA, choose "IRA". Please confirm with ${get(
    deal
  )?.company?.name?.trim()} that this offering supports IRAs.`;

  const onChange = (e: CustomEvent): void => {
    const profileType = e.detail.value;
    if (profileType === $entity.type) return;

    handleEntity(profileType);
  };

  const handleEntity = (type: EntityTypes) => {
    const item = ENTITY_TYPES.find(item => item.type === type);
    prefillProfiles(type);
    $selectedProfileId = null;

    if (item) {
      item.onClick(type, item.step);
    }

    entity.set({
      ...get(entity),
      subType: type === EntityTypes.JOINT ? 'Joint Tenant' : '',
      subTypeCode:
        type === EntityTypes.JOINT ? EntitySubTypes.JOINT_TENANT : '',
    });
    sectionsStore.resetContactInformation();
  };

  if ($dealFlags.investor_conversion_invest_as_default) {
    if (!$entity.type) handleEntity(EntityTypes.INDIVIDUAL);
  }

  onMount(() => {
    if (!$entity.type) handleEntity(EntityTypes.INDIVIDUAL);
  });
</script>

<div bind:this={rootElement} data-testid="select-entity-container">
  <div class="flex items-center gap-1 mb-1 mt-3">
    <span
      class="text-sm leading-5 text-[var(--dm-text-primary-color, var(--palettes-neutral-775, #344054))]"
    >
      Pick investor type
    </span>
    <Icon
      class="cursor-pointer"
      name="help"
      density="default"
      bind:this={trigger}
    />
    <Tooltip
      class="inline-block relative"
      trigger="click"
      triggeredBy={trigger}
      data-testid="select-entity-popover-content"
    >
      <p
        class="font-inter font-normal text-sm leading-6 tracking-normal max-w-[15rem]"
        data-testid="select-entity-popover-content"
      >
        {tooltipText}
      </p>
    </Tooltip>
  </div>

  <SelectInput
    id="entity-type"
    name="entityType"
    on:select={onChange}
    value={currentEntity}
    options={SelectItems.map(item => ({
      value: item.value,
      label: item.label,
    }))}
    {rootElement}
    data-testid="select-input"
  />
</div>
