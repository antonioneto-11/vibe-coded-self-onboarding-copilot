<!--
  @component ProfileList.svelte
  @todo When we decide to use the catalyst component, remove this component.
  @deprecated Use ProfileList.svelte from application/app/frontend/components/ibex/checkouts/sections/ContactInformation/ProfileList.svelte instead
-->
<script lang="ts">
  import {onMount} from 'svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import UnsupportedRegionAlert from 'Components/ibex/checkouts/alerts/UnsupportedRegionAlert.svelte';
  import {
    EntityTypes,
    OwnerTypes,
    profilesStore,
  } from 'Store/investorProfile/profilesStore';
  import type {Profile, BaseProfile} from 'Store/investorProfile/profilesStore';
  import {
    entity,
    selectedProfileId,
    unsupportedProfileId,
    invalidProfileId,
    clearErrorState,
  } from 'Store/ibex/checkouts/profileStore';
  import {
    steps,
    InvestorProfileSteps,
    currentStep,
  } from 'Store/investorProfile/currentStepStore';
  import {dealId} from 'Store/investorProfile/dealIdStore';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';
  import {getHoldingTypeLabel} from 'Utility/investorProfile/investorProfileForm';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    getCountryCode,
    entitiesProfile,
    isSupportedProfile,
  } from 'Utility/checkoutFlow/investorProfile';
  import {
    countryBlockReason,
    isCountryBlocked,
  } from 'Utility/checkoutFlow/contactInformation/regionBlocks';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import {
    stepByEntityType,
    labelByEntityType,
  } from 'Utility/checkoutFlow/contactInformation/selectEntity';
  import {sectionsStore} from 'Store/ibex/checkouts/sectionsStore';
  import {investorId} from 'Store/investorProfile/investorIdStore';
  import {campaignId} from 'Store/ttwStore';

  export let onFinish: () => void = null;
  export let show: boolean = true;
  export let loadingProfile: boolean = false;

  type SelectableProfileItem = {
    group: string;
    separator?: boolean;
    value: string | number;
    label: string;
    disabled: boolean;
    disabledReason?: string;
    logo?: string;
    description?: string;
  };
  let profileItems: SelectableProfileItem[] = [];

  let selectedLabel: string;
  let isLoading: boolean = false;

  const getProfileIdFromEvent = (value: number | string): number => {
    return typeof value === 'string' ? Number(value) : value;
  };

  const onProfileSelect = async (e: CustomEvent): Promise<void> => {
    const details = e.detail as unknown as {
      value: number;
      selectedLabel: string;
    };

    const profileId = details?.value
      ? getProfileIdFromEvent(details.value)
      : null;

    const profile = findProfileById(profileId);
    if (isSupportedProfile(profile)) {
      const setInvestor = $dealId && $investorId;
      if (setInvestor) {
        await selectedProfileId.updateProfileId(profileId);
      } else {
        $selectedProfileId = profileId;
      }

      loadingProfile = true;
      await entity.getProfile(profileId);
      loadingProfile = false;

      // Always allowing to edit profile on clicking the closed detail section
      const step = stepByEntityType(profile.type);
      steps.push(step);

      if (!$unsupportedProfileId && !$invalidProfileId && setInvestor)
        onFinish();
    } else {
      $unsupportedProfileId = profileId;
      $invalidProfileId = null;
      $selectedProfileId = profileId;
      steps.set([InvestorProfileSteps.SELECT]);
    }
  };

  const onCreateNew = (callback: () => void): void => {
    clearErrorState();
    selectedProfileId.set(null);
    entity.set(defaultEntity());
    steps.set([InvestorProfileSteps.SELECT_TYPE]);
    sectionsStore.resetContactInformation();
    callback();
  };

  const findProfileById = (profileId: number): Profile => {
    return $profilesStore.find(profile => profile.id === profileId);
  };

  const profileName = (
    primaryEntity: BaseProfile,
    secondaryEntity: BaseProfile
  ): string => {
    const primaryEntityName: string = buildName(primaryEntity);
    const secondaryEntityName: string = buildName(secondaryEntity);
    const secondaryText = secondaryEntityName
      ? ` & ${secondaryEntityName}`
      : '';
    return `${primaryEntityName}${secondaryText}`;
  };

  const buildName = (entity: BaseProfile) => {
    return ['first_name', 'last_name', 'name']
      .map(n => entity?.[n])
      .filter(n => !!n)
      .join(' ');
  };

  const getName = (profile: Profile): string => {
    const [primary, secondary] = entitiesProfile(profile);

    return profileName(primary, secondary);
  };

  const getJointProfileName = (profile: Profile): string => {
    if (profile.primary_holder.first_name && profile.joint_holder.first_name) {
      return `${capitalizeFirstLetter(
        profile.primary_holder.first_name
      )} & ${capitalizeFirstLetter(profile.joint_holder.first_name)}`;
    }

    return 'Joint';
  };

  const profileOption = (profile: Profile): SelectableProfileItem => {
    const isJoint = profile.type === EntityTypes.JOINT;
    const label = isJoint ? getJointProfileName(profile) : getName(profile);
    const description = isJoint
      ? getHoldingTypeLabel(profile?.joint_type)
      : labelByEntityType(profile.type);

    const profileCountryCode = getCountryCode(profile);

    const {blocked, reason} = isCountryBlocked(profileCountryCode);
    const {isCountryUnsupported} = countryBlockReason(reason?.code);

    const selectItemObject = {
      group: 'user',
      value: profile.id,
      label: `${label} - `,
      description: description,
      disabled: blocked && !isCountryUnsupported,
      disabledReason: 'Country not supported for this investment',
    };

    if (blocked && !isCountryUnsupported) {
      Object.assign(selectItemObject, {
        disabled: true,
        disabledReason:
          'Investors in this region are not eligible to invest in this offering',
      });
    }

    if (profile.owner && profile.owner_type !== OwnerTypes.USER) {
      Object.assign(selectItemObject, {
        group: 'other',
        logo: profile.owner.logo,
        label: `${profile.owner.name} ${label} - `,
      });
    }

    return selectItemObject;
  };

  const setProfiles = (): void => {
    if (
      $profilesStore.length === 0 &&
      $steps[0] === InvestorProfileSteps.SELECT &&
      $steps.length === 1
    )
      steps.set([InvestorProfileSteps.SELECT_TYPE]);

    const userOwnedProfiles = $profilesStore
      .filter(
        p =>
          p.user_id === $investor?.user?.id && p.owner_type === OwnerTypes.USER
      )
      .map(profileOption);

    const otherProfiles = $profilesStore
      .filter(
        p =>
          p.user_id === $investor?.user?.id && p.owner_type !== OwnerTypes.USER
      )
      .map(profileOption);

    const reservationProfiles = $profilesStore
      .filter(
        p =>
          p.type === EntityTypes.INDIVIDUAL && p.owner_type === OwnerTypes.USER
      )
      .map(profileOption);

    profileItems = $campaignId
      ? reservationProfiles
      : otherProfiles.concat(userOwnedProfiles);
  };

  onMount(async () => {
    isLoading = true;
    await profilesStore.fetchProfiles($dealId, $investor?.user?.id);
    setProfiles();
    isLoading = false;
  });

  $: {
    const selectedProfileItem: SelectableProfileItem = profileItems.find(
      item => item.value === $selectedProfileId
    );
    selectedLabel = `${selectedProfileItem?.label ?? ''}${
      selectedProfileItem?.description ?? ''
    }`;
  }
</script>

{#if show}
  <div data-testid="profile-list">
    {#if isLoading}
      <LoadingSpinner />
    {:else if $profilesStore.length > 0}
      <Form id="select-profile-form">
        <slot name="top-label">
          <div class="label">Investing as</div>
        </slot>
        <Select
          displaySeparators={true}
          displayItemSeparators={false}
          emitChange
          name="profile"
          items={profileItems}
          logoField="logo"
          labelField="label"
          valueField="value"
          groupField="group"
          descriptionField="description"
          on:change={e => onProfileSelect(e)}
          newLayout={true}
          placeholder="Select profile"
          bind:selectedLabel
        >
          <div slot="extra-item" let:clickCallback>
            <slot name="extra-item-container">
              <div
                class="secondary-text"
                on:click={() => onCreateNew(clickCallback)}
                on:keydown={() => onCreateNew(clickCallback)}
                role="button"
                tabindex="0"
              >
                <i class="fa fa-plus" />
                Create new profile
              </div>
            </slot>
          </div>
        </Select>
        {#if $invalidProfileId && $currentStep === InvestorProfileSteps.SELECT}
          <div class="py-3"><LocalAlert /></div>
        {/if}

        {#if $unsupportedProfileId}
          <UnsupportedRegionAlert />
        {/if}
      </Form>
    {/if}
  </div>
{/if}

<style>
  .label {
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #344054;
    margin-bottom: 0.35rem;
  }

  .secondary-text {
    font-size: 1rem;
    line-height: 1.5rem;
    color: #667085;
    margin: 1rem;
    cursor: pointer;
  }
</style>
