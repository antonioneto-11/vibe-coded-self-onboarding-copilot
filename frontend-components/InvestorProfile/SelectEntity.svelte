<script lang="ts">
  import NavigationButton from 'Components/InvestorProfile/NavigationButton.svelte';
  import Header from 'Components/InvestorProfile/Header.svelte';
  import ContactIcon from 'Components/Common/icons/Contact.svelte';
  import ContactPairIcon from 'Components/Common/icons/ContactPair.svelte';
  import CorporationIcon from 'Components/Common/icons/Corporation.svelte';
  import BankIcon from 'Components/Common/icons/Bank.svelte';
  import ShieldDollarIcon from 'Components/Common/icons/ShieldDollar.svelte';
  import Link from 'Components/InvestorProfile/Entity/Link.svelte';

  import {
    steps,
    InvestorProfileSteps,
  } from 'Store/investorProfile/currentStepStore';
  import type {EntityType} from 'Store/investorProfile/entityStore';
  import {entity} from 'Store/investorProfile/entityStore';
  import {EntityTypes, EntityLabels} from 'Store/investorProfile/profilesStore';
  import type {EntityTypeItem} from 'Store/investorProfile/profilesStore';
  import EntityTypeHelp from 'Components/InvestorProfile/HelpBoxes/EntityTypeHelp.svelte';

  const onClick = (type: EntityType, step: InvestorProfileSteps): void => {
    steps.push(step);
    $entity.type = type;
  };

  const redirectOnClick = (type: string): void => {
    window.location.href = `./profile/skip?type=${type}`;
  };

  const ENTITY_TYPES: EntityTypeItem[] = [
    {
      step: InvestorProfileSteps.CREATE_INDIVIDUAL,
      type: EntityTypes.INDIVIDUAL,
      icon: ContactIcon,
      label: EntityLabels.INDIVIDUAL,
      onClick: onClick,
    },
    {
      step: InvestorProfileSteps.CREATE_JOINT,
      type: EntityTypes.JOINT,
      icon: ContactPairIcon,
      label: EntityLabels.JOINT,
      onClick: onClick,
    },
    {
      step: InvestorProfileSteps.CREATE_CORPORATION,
      type: EntityTypes.CORPORATION,
      icon: CorporationIcon,
      label: EntityLabels.CORPORATION,
      onClick: redirectOnClick,
    },
    {
      step: InvestorProfileSteps.CREATE_TRUST,
      type: EntityTypes.TRUST,
      icon: BankIcon,
      label: EntityLabels.TRUST,
      onClick: redirectOnClick,
    },
    {
      step: InvestorProfileSteps.CREATE_MANAGED,
      type: EntityTypes.MANAGED,
      icon: ShieldDollarIcon,
      label: EntityLabels.MANAGED,
      onClick: redirectOnClick,
    },
  ];
</script>

<div class="py-2" data-testid="select-entity-container">
  <div class="row mb-4">
    <div class="col-12">
      <Header />
    </div>
    <div class="col-12">
      <EntityTypeHelp />
    </div>
  </div>

  {#each ENTITY_TYPES as entityType}
    <Link {entityType} />
  {/each}

  <div class="row mb-4">
    <div class="col-12">
      <NavigationButton backward>
        <div>Back</div>
      </NavigationButton>
    </div>
  </div>
</div>
