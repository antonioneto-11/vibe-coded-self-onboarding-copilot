<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import {IconButton} from 'Catalyst/components/IconButton';
  import Selector from 'Components/shared/Selector/Selector.svelte';
  import {enterpriseTeamStore} from 'Store/enterprise/setting/teamStore';
  import {alerts} from 'Store/globalStore';
  import EnterpriseAdmin from 'Components/Enterprise/Teams/EnterpriseAdmin.svelte';
  import type {EnterpriseTeamMemberResponse} from 'Types/Enterprise/teams';
  import type {SelectorContainerItem} from 'Types/shared/Selector';

  export let member: EnterpriseTeamMemberResponse;

  let items: {left: SelectorContainerItem[]; right: SelectorContainerItem[]};
  let allItems: SelectorContainerItem[];
  let isSubmitting = false;
  let isAdmin = false;

  const dispatch = createEventDispatcher();

  const handleCancel = () => {
    dispatch('cancel');
  };

  const handleSubmit = async () => {
    isSubmitting = true;

    try {
      await enterpriseTeamStore.updateTeamMember(
        member.id,
        items.right.map(({id}) => id),
        isAdmin
      );

      alerts.add(
        'success',
        'Enterprise member updated successfully.',
        true,
        true
      );
      dispatch('save');
    } catch (error) {
      alerts.add('danger', error, true, true);
    } finally {
      isSubmitting = false;
      dispatch('cancel');
    }
  };

  onMount(async () => {
    try {
      isAdmin = member.role === 'Admin';
      const enterpriseDeals = await enterpriseTeamStore.getEnterpriseDeals();
      const mappedEnterpriseDeals = enterpriseDeals.map(deal => ({
        id: deal.id,
        category: deal.company_name,
        name: deal.title,
      }));

      items = {
        left: mappedEnterpriseDeals.filter(
          ({id}) => !member.accessible_deal_ids.includes(id)
        ),
        right: mappedEnterpriseDeals.filter(({id}) =>
          member.accessible_deal_ids.includes(id)
        ),
      };
      allItems = [...items.left, ...items.right];
    } catch (error) {
      alerts.add('danger', error, true, true);

      items = {left: [], right: []};
      allItems = [];
    }
  });
</script>

<div class="h-full content">
  <div class="details">
    <CatalystApp>
      <IconButton class="mb-6" icon="arrow_back" on:click={handleCancel} />
    </CatalystApp>
    <EnterpriseAdmin bind:isAdmin />
    {#if !isAdmin}
      <div class="h-full overflow-hidden d-flex flex-column">
        <div class="d-flex justify-content-between limited-access-container">
          <div>
            <strong>Limited Deal Access</strong>
            <div>Configure which deals this user has access to.</div>
          </div>
        </div>
        <Selector
          containers={{
            left: {
              emptyText: '',
              isLoading: !items?.left,
              items: items?.left,
              label: 'Available Deals',
              onUpdate: left => {
                items = {
                  left: [...left],
                  right: allItems.filter(
                    ({id}) => !left.find(item => item.id === id)
                  ),
                };
              },
            },
            right: {
              emptyText:
                'Grant the user deal access by selecting from the available deals and moving them here using the arrows.',
              isLoading: !items?.right,
              items: items?.right,
              label: 'User Deals',
              onUpdate: right => {
                items = {
                  left: allItems.filter(
                    ({id}) => !right.find(item => item.id === id)
                  ),
                  right: [...right],
                };
              },
            },
          }}
        />
      </div>
    {/if}
    <CatalystApp>
      <footer class="flex justify-end !gap-4 mt-6">
        <Button
          disabled={isSubmitting}
          label="Cancel"
          size="md"
          style="tonal"
          on:click={handleCancel}
        />
        <Button
          disabled={isSubmitting}
          label="Save"
          size="md"
          on:click={handleSubmit}
        />
      </footer>
    </CatalystApp>
  </div>
</div>

<style>
  .overflow-hidden {
    overflow: hidden;
  }

  .h-full {
    height: 100%;
  }

  .details {
    display: flex;
    flex-direction: column;
    color: #101828;
    background-color: #fff;
    height: 100%;
  }

  .limited-access-container {
    align-items: center;
    margin-bottom: 1.5rem;

    & > :global(*) + :global(*) {
      margin-bottom: 0 !important;
    }

    & strong {
      color: #344054;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5;
    }

    & div {
      color: #667085;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.42857;
    }
  }
</style>
