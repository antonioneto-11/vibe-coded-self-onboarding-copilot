<script lang="ts">
  import {every, findLast} from 'lodash';
  import {onMount} from 'svelte';
  import type {Writable} from 'svelte/store';

  import {alerts} from 'Store/globalStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {
    addNewTier,
    deleteTier,
    incentivePlans,
    loadIncentivePlan,
    reorderHumanizedIndexes,
  } from 'Store/deals/settings/Incentives/IncentivePlanStore';

  import {
    getTimeIncentivePlans,
    incentivePlanValidationSchema,
    allTiersAreValid,
  } from 'Utility/deals/settings/IncentivesSettings';
  import {postIncentivePlan} from 'Utility/incentivePlan/postIncentivePlan';
  import {patchIncentivePlan} from 'Utility/incentivePlan/patchIncentivePlan';

  import {IncentiveTierStatus} from 'Types/incentivePlan/incentiveTypes';
  import type {
    IncentivePlanData,
    IncentivePlanTierData,
  } from 'Types/incentivePlan/incentiveTypes';

  import Table from 'Components/Common/DataTable/Table.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {Button as CatalystButton} from 'Catalyst/components/Button';
  import Confirmation from 'Components/Common/Modal/Confirmation.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  import Wrapper from 'Components/deals/settings/Incentive/Wrapper.svelte';
  import Container from 'Components/deals/settings/Common/Container.svelte';
  import Header from 'Components/deals/settings/Common/Header.svelte';
  import Row from 'Components/deals/settings/Incentive/IssuerTable/Row.svelte';
  import FundedByDeadline from 'Components/deals/settings/Incentive/FundedByDeadline.svelte';

  export let dealId: string;
  export let applyNewStyle: boolean;

  const FORM_ID: string = 'settings-issuer-table-form';

  let fundedByEnabled: boolean = false;
  let isValid: boolean;
  let showSubmitConfirmation: boolean = false;
  let creatingNewPlan: boolean;

  onMount(async () => {
    newStyleStore.set(applyNewStyle);
    const fetchedIncentivePlans = await getTimeIncentivePlans(dealId);

    handleLoadIncentivePlan(fetchedIncentivePlans);
    syncDataStore();
  });

  const handleLoadIncentivePlan = (
    fetchedIncentivePlans: IncentivePlanData[]
  ) => {
    creatingNewPlan = false;

    const isLastIncentivePlanComplete = every(
      findLast(fetchedIncentivePlans)?.tiers,
      tier => tier.status === IncentiveTierStatus.COMPLETE
    );

    if (!fetchedIncentivePlans.length || isLastIncentivePlanComplete) {
      creatingNewPlan = true;
    }

    loadIncentivePlan(fetchedIncentivePlans);

    const lastIncentivePlan = findLast($incentivePlans);

    const offset = lastIncentivePlan?.funded_by_offset;
    fundedByEnabled = offset !== null && offset !== undefined && offset >= 0;
  };

  const handleOnSubmit = async () => {
    const lastIncentivePlan = findLast($incentivePlans);
    if (!fundedByEnabled) lastIncentivePlan.funded_by_offset = null;
    const tiersValid = allTiersAreValid(lastIncentivePlan);
    if (!tiersValid) return;

    try {
      let receivedIncentivePlan: IncentivePlanData;

      if (creatingNewPlan) {
        receivedIncentivePlan = await postIncentivePlan(
          dealId,
          lastIncentivePlan
        );
      } else {
        receivedIncentivePlan = await patchIncentivePlan(
          dealId,
          lastIncentivePlan
        );
      }

      const newIncentivePlans = [...$incentivePlans.slice(0, -1)];

      if (receivedIncentivePlan) newIncentivePlans.push(receivedIncentivePlan);

      handleLoadIncentivePlan(newIncentivePlans);

      alerts.add('success', 'Discount price updated!', true, true);
      if (applyNewStyle) {
        alertStore.setAlert({
          type: 'success',
          message: 'Discount price updated!',
        });
      }
    } catch (error) {
      alertStore.setAlert({
        type: 'danger',
        message: error.message.split('\n').join('</br>'),
      });
    }

    showSubmitConfirmation = false;
  };

  const handleNewTier = () => {
    const lastIncentivePlan = findLast($incentivePlans);
    const tiersValid = allTiersAreValid(lastIncentivePlan);

    if (!tiersValid) return;

    addNewTier(lastIncentivePlan);
    syncDataStore();
  };

  const handleDeleteTier = (
    currentPlan: IncentivePlanData,
    currentTier: IncentivePlanTierData
  ) => {
    if (currentTier.status !== IncentiveTierStatus.UPCOMING) return;

    currentPlan = deleteTier(currentPlan, currentTier);
    reorderHumanizedIndexes(currentPlan);
    syncDataStore();
  };

  $: lastPlanTiers = $incentivePlans[$incentivePlans.length - 1]?.tiers;
  $: lastPlanActive = lastPlanTiers?.some(tier => tier.status === 'active');

  let dataStore: Writable<{
    tiers: {discount: string; end_at: string}[];
    funded_by_offset: number;
    funded_by_enabled: boolean;
    start_at: string;
  }> = null;
  /**
   * This function is used to sync the data store with the current incentive plan
   * This is needed because when we delete a tier and add a new one, the original data store becomes undefined
   */
  const syncDataStore = async () => {
    const lastIncentivePlan = findLast($incentivePlans);
    const mappedData = lastIncentivePlan?.tiers?.map(tier => {
      return {
        discount: tier.incentive_percentage,
        end_at: tier.end_at,
        start_at: tier.start_at,
        _delete: tier._delete.toString(),
      };
    });

    dataStore.set({
      tiers: mappedData,
      start_at: lastIncentivePlan?.active_at,
      funded_by_offset: lastIncentivePlan?.funded_by_offset || 0,
      funded_by_enabled: fundedByEnabled,
    });
  };
</script>

<Wrapper>
  <div id="issuer-table-wrapper">
    <Container
      noPadding
      className={$newStyleStore
        ? 'flex flex-col rounded-2xl shadow-none !border-none issuer-table-container'
        : ''}
    >
      {#if $newStyleStore}
        <CatalystButton
          class="text-right self-end"
          label="Add new tier"
          size="md"
          leadingIcon="add"
          on:click={handleNewTier}
        />
      {:else}
        <Header
          heading={'Discount price by date tiers'}
          hasPadding
          buttonHeader
        >
          <div slot="header-button">
            <Button
              label="Add New Tier"
              class="btn btn-primary mr-2"
              icon="fa fa-plus mr-2"
              on:click={handleNewTier}
            />
          </div>
        </Header>
      {/if}

      <Form
        id={FORM_ID}
        schema={incentivePlanValidationSchema}
        class={applyNewStyle ? 'card' : ''}
        on:submit={() => {
          showSubmitConfirmation = true;
        }}
        bind:valid={isValid}
        bind:dataStore
      >
        <Table rows={$incentivePlans} visible={false}>
          <thead slot="head" class:text-nowrap={applyNewStyle}>
            <tr>
              <th>Plan</th>
              <th>Tier</th>
              <th class="col-3">Start Date</th>
              <th class="col-3">End Date</th>
              <th class="col-2">Funding Deadline</th>
              <th class="col-2">% Discount</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody class:text-nowrap={applyNewStyle}>
            {#each $incentivePlans as plan, planIndex (plan.id)}
              {@const tiers = plan.tiers}

              {#each tiers as tier, tierIndex (tierIndex)}
                <Row
                  editingPlan={planIndex === $incentivePlans.length - 1}
                  {tierIndex}
                  bind:incentivePlan={plan}
                  incentiveTier={tier}
                  previousTier={tiers[tierIndex - 1]}
                  onDeleteTier={() => handleDeleteTier(plan, tier)}
                  {fundedByEnabled}
                />
              {/each}
            {/each}
          </tbody>
          <div slot="bottom">
            {#if $incentivePlans.length}
              <FundedByDeadline
                bind:fundedByEnabled
                bind:fundedByOffset={
                  $incentivePlans[$incentivePlans.length - 1].funded_by_offset
                }
                {lastPlanActive}
              />
            {/if}

            <LocalAlert />

            <Button
              type="submit"
              label="Save"
              class="btn btn-primary m-2"
              id="incentive-plan-save"
              disabled={!isValid}
            />
          </div>
        </Table>

        {#if $newStyleStore}
          <div class="flex flex-col items-center">
            {#if $incentivePlans.length}
              <FundedByDeadline
                bind:fundedByEnabled
                bind:fundedByOffset={
                  $incentivePlans[$incentivePlans.length - 1].funded_by_offset
                }
                {lastPlanActive}
              />
            {/if}

            <div class="mb-1">
              <LocalAlert />
            </div>

            <CatalystButton
              size="md"
              type="submit"
              label="Save"
              disabled={!isValid}
            />
          </div>
        {/if}
      </Form>
    </Container>

    <div id="issuer-table-modal-confirmation">
      <Confirmation
        bind:show={showSubmitConfirmation}
        buttonColor="#2e9990"
        message="Are you sure you want to make this update?"
        textBody="Modifications made to active and upcoming tiers need to be disclosed and reflected appropriately to investors and in all related documents (e.g. Update the “Form C” of a “Reg CF” offering)."
        textButton="Confirm"
        action={handleOnSubmit}
      />
    </div>
  </div>
</Wrapper>

<style lang="postcss">
  #issuer-table-wrapper {
    & :global(.content.issuer-table-container input) {
      height: auto;
      border-radius: 0.25rem;
      border: 1px solid #d0d5dd;
      background: #fff;
      padding: 0.5rem 0.75rem;
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

      &:active,
      &:focus {
        border: 1px solid #abd6d3 !important;
        box-shadow:
          0px 1px 2px 0px rgba(16, 24, 40, 0.05),
          0px 0px 0px 4px #eaf5f4;
      }

      &:focus-visible {
        outline: none;
      }
    }

    & :global(input) {
      width: auto;
      height: auto;
    }
  }
</style>
