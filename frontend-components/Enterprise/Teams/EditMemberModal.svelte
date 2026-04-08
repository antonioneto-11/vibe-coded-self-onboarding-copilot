<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import Selector from 'Components/shared/Selector/Selector.svelte';
  import {enterpriseTeamStore} from 'Store/enterprise/setting/teamStore';
  import {alerts} from 'Store/globalStore';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import EnterpriseAdmin from 'Components/Enterprise/Teams/EnterpriseAdmin.svelte';
  import type {EnterpriseTeamMemberResponse} from 'Types/Enterprise/teams';
  import type {SelectorContainerItem} from 'Types/shared/Selector';
  import {newStyleStore} from 'Store/newStyleStore';

  export let isModalOpen: boolean = false;
  export let member: EnterpriseTeamMemberResponse;

  let items: {left: SelectorContainerItem[]; right: SelectorContainerItem[]};
  let allItems: SelectorContainerItem[];
  let isSubmitting = false;
  let isAdmin = false;

  const dispatch = createEventDispatcher();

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
      isModalOpen = false;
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

<Modal centered isOpen={isModalOpen} large close={() => (isModalOpen = false)}>
  <div slot="title">
    <h5 class="modal-title font-weight-bold" id="modalTitle">
      Edit Team Member
    </h5>
  </div>
  <div slot="content" class="content">
    <div class="details">
      <EnterpriseAdmin bind:isAdmin />
      {#if !isAdmin}
        <div>
          <div
            class="d-flex justify-content-between limited-access-container"
            class:new-style={$newStyleStore}
          >
            <div>
              <strong>Limited Deal Access</strong>
              <div>Configure which deals this user has access to.</div>
            </div>
          </div>
          {#if !$newStyleStore}
            <hr class="divider" />
          {/if}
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
    </div>
  </div>
  <div slot="footer" class="modal-footer-member">
    <Button
      colorScheme={ButtonColorScheme.GRAY}
      disabled={isSubmitting}
      variant={ButtonVariant.OUTLINE}
      on:click
    >
      Cancel
    </Button>
    <Button
      colorScheme={ButtonColorScheme.PRIMARY}
      disabled={isSubmitting}
      on:click={handleSubmit}>Save</Button
    >
  </div>
</Modal>

<style>
  .details {
    display: flex;
    flex-direction: column;
    padding: 16px;
    color: #101828;
    background-color: #fff;
    border-radius: 4px;
    box-shadow:
      0px 4px 8px -2px rgba(16, 24, 40, 0.1),
      0px 2px 4px -2px rgba(16, 24, 40, 0.06);
  }

  .divider {
    margin-bottom: 16px;
    margin-top: 0px;
    border: 1px solid #eaecf0;
    height: 1px;
    background-color: #eaecf0;
    width: 100%;
  }

  .modal-footer-member > :global(*) + :global(*) {
    margin-left: 12px !important;
  }

  .modal-footer-member {
    display: flex;
  }

  .limited-access-container {
    align-items: center;
    margin-bottom: 1rem;

    & > :global(*) + :global(*) {
      margin-bottom: 0 !important;
    }

    &.new-style {
      margin-bottom: 1.5rem;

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
  }
</style>
