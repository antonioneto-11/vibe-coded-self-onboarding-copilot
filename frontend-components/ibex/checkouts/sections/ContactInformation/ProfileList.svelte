<script lang="ts">
  import {onMount} from 'svelte';

  import type {Profile, BaseProfile} from 'Store/investorProfile/profilesStore';

  import {campaignId} from 'Store/ttwStore';
  import {dealId} from 'Store/investorProfile/dealIdStore';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {
    EntityTypes,
    OwnerTypes,
    profilesStore,
  } from 'Store/investorProfile/profilesStore';
  import {
    entity,
    selectedProfileId,
    unsupportedProfileId,
    invalidProfileId,
    clearErrorState,
  } from 'Store/ibex/checkouts/profileStore';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {investorId} from 'Store/investorProfile/investorIdStore';
  import {sectionsStore} from 'Store/ibex/checkouts/sectionsStore';
  import {
    steps,
    InvestorProfileSteps,
    currentStep,
  } from 'Store/investorProfile/currentStepStore';

  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';
  import {
    countryBlockReason,
    isCountryBlocked,
  } from 'Utility/checkoutFlow/contactInformation/regionBlocks';
  import {
    getCountryCode,
    entitiesProfile,
    isSupportedProfile,
  } from 'Utility/checkoutFlow/investorProfile';
  import {getHoldingTypeLabel} from 'Utility/investorProfile/investorProfileForm';
  import {
    stepByEntityType,
    labelByEntityType,
  } from 'Utility/checkoutFlow/contactInformation/selectEntity';

  import Form from 'Components/Common/Form/Form.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import UnsupportedRegionAlert from 'Components/ibex/checkouts/alerts/UnsupportedRegionAlert.svelte';

  export let onFinish: () => void = null;
  export let loadingProfile: boolean = false;
  export let show: boolean = true;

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

  let isLoading: boolean = false;
  let profileItems: SelectableProfileItem[] = [];
  let rootElement: HTMLElement;

  const getProfileIdFromEvent = (value: number | string): number => {
    return typeof value === 'string' ? Number(value) : value;
  };

  const onProfileSelect = async (e: CustomEvent): Promise<void> => {
    const details = e.detail;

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
</script>

{#if show}
  <div data-testid="profile-list" bind:this={rootElement}>
    {#if isLoading}
      <LoadingSpinner />
    {:else if $profilesStore.length > 0}
      <Form id="select-profile-form">
        <slot name="top-label">
          <div class="label">Investing as</div>
        </slot>
        <SelectInput
          id="profile-list"
          name="profile"
          options={profileItems.map(item => ({
            value: item.value.toString(),
            label: item.label,
            description: item.description,
          }))}
          on:select={e => onProfileSelect(e)}
          placeholder="Select profile"
          {rootElement}
        >
          <div
            slot="separator"
            class="line-separator mb-1"
            data-testId="line-separator"
          />

          <div
            slot="extra-item"
            let:clickCallback
            class="create-profile-button-wrapper"
          >
            <div
              aria-label="Create new profile"
              role="button"
              tabindex="0"
              class="create-profile-button flex items-center gap-1"
              use:accessibilityClick={() => onCreateNew(clickCallback)}
            >
              <Icon name="add" />
              Create new profile
            </div>
          </div>
        </SelectInput>
        <div class="line-separator mb-3" data-testId="line-separator" />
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

  .line-separator {
    margin: 1rem 0 0;
    border-top: 1px solid #e5e5e5;
    width: 100%;
  }

  .create-profile-button {
    font-size: 1rem;
    line-height: 1.5rem;
    margin: 1rem;
    cursor: pointer;
    color: var(--primary-default);

    &:hover {
      color: var(--palettes-brand-color-600);
    }
  }
</style>
