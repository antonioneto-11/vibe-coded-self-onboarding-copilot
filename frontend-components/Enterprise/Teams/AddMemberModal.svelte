<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {Button as CatalystButton} from 'Catalyst/components/Button';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import type {ValidationSchema} from 'Utility/validations/types';
  import type {EnterpriseTeamMemberResponse} from 'Types/Enterprise/teams';
  import {alerts} from 'Store/globalStore';
  import {enterpriseTeamStore} from 'Store/enterprise/setting/teamStore';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import EnterpriseAdmin from 'Components/Enterprise/Teams/EnterpriseAdmin.svelte';
  import Selector from 'Components/shared/Selector/Selector.svelte';
  import type {SelectorContainerItem} from 'Types/shared/Selector';
  import {newStyleStore} from 'Store/newStyleStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {cn} from 'Catalyst/cn';

  export let isModalOpen: boolean = false;
  let showDealSelector = $newStyleStore;
  let isAdmin = false;
  let items: {left: SelectorContainerItem[]; right: SelectorContainerItem[]};
  let allItems: SelectorContainerItem[];

  onMount(async () => {
    try {
      const enterpriseDeals = await enterpriseTeamStore.getEnterpriseDeals();

      items = {
        left: enterpriseDeals.map(deal => ({
          id: deal.id,
          category: deal.company_name,
          name: deal.title,
        })),
        right: [],
      };
      allItems = [...items.left, ...items.right];
    } catch (error) {
      alerts.add('danger', error, true, true);

      items = {left: [], right: []};
      allItems = [];
    }
  });

  const dispatch = createEventDispatcher<{
    addMember: EnterpriseTeamMemberResponse;
  }>();

  $: isDisabled = false;

  const formId = Math.random().toString(36);

  const validationSchema: ValidationSchema = {
    firstName: 'required',
    lastName: 'required',
    email: 'required|email',
  };

  const handleSubmit = async (event: CustomEvent): Promise<void> => {
    const {firstName, lastName, email} = event.detail.data;
    const {isValid} = event.detail;

    if (isValid) {
      isDisabled = true;
      try {
        await enterpriseTeamStore.addTeamMember({
          firstName,
          lastName,
          email,
          admin_role: isAdmin,
          accessible_deal_ids: showDealSelector
            ? items.right.map(({id}) => id)
            : [],
        });

        dispatch('addMember');
        alerts.add('success', 'Enterprise member added successfully.');
      } catch (error) {
        alerts.add('danger', error, true, true);
      } finally {
        isDisabled = false;
        isModalOpen = false;
      }
    }
  };
</script>

<Modal centered isOpen={isModalOpen} large close={() => (isModalOpen = false)}>
  <div slot="title">
    <h5 class="modal-title font-weight-bold" id="modalTitle">
      Invite New Team Member
    </h5>
  </div>
  <div slot="content" class="content">
    <div class="details">
      <p class="title">Details</p>
      <hr class="divider" />
      <Form {validationSchema} id={formId} on:submit={handleSubmit}>
        <div
          class={cn(
            'd-flex flex-sm-row flex-column inputs-container align-items-center',
            $newStyleStore && 'new-style'
          )}
        >
          {#if $newStyleStore}
            <input
              class="form-input"
              placeholder="First name"
              name="firstName"
              id="firstName"
              value=""
            />
            <input
              class="form-input"
              placeholder="Last name"
              name="lastName"
              id="lastName"
              value=""
            />
          {:else}
            <Input
              label="First Name"
              placeholder="John"
              name="firstName"
              id="firstName"
              value=""
            />
            <Input
              label="Last Name"
              placeholder="Smith"
              name="lastName"
              id="lastName"
              value=""
            />
          {/if}
        </div>
        {#if $newStyleStore}
          <input
            class="mt-3 form-input"
            placeholder="email@website.com"
            name="email"
            id="email"
            value=""
          />
        {:else}
          <Input
            label="Email"
            placeholder="john.smith@example.com"
            name="email"
            id="email"
            value=""
          />
        {/if}
      </Form>
    </div>
    <div class="details" class:new-style={$newStyleStore}>
      <div>
        <EnterpriseAdmin bind:isAdmin />
        {#if !isAdmin}
          <div class="d-flex justify-content-between toogle-container">
            <div>
              <strong>
                {$newStyleStore ? 'Limited deal access' : 'Limited Deal Access'}
              </strong>
              <div>Configure which deals this user has access to.</div>
            </div>
            {#if !$newStyleStore}
              <ToggleSwitch
                name="limited_access"
                bind:checked={showDealSelector}
              />
            {/if}
          </div>
          {#if showDealSelector}
            <hr class="divider" class:new-style={$newStyleStore} />
            <Selector
              containers={{
                left: {
                  emptyText: '',
                  isLoading: !items?.left,
                  items: items?.left,
                  label: $newStyleStore ? 'Available deals' : 'Available Deals',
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
                  label: $newStyleStore ? 'User deals' : 'User Deals',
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
          {/if}
        {/if}
      </div>
    </div>
  </div>
  <div
    slot="footer"
    class="modal-footer-member"
    class:new-style={$newStyleStore}
  >
    {#if $newStyleStore}
      <CatalystApp>
        <CatalystButton
          disabled={isDisabled}
          label="Discard changes"
          size="md"
          style="tonal"
          on:click={() => (isModalOpen = false)}
        />
        <CatalystButton
          disabled={isDisabled}
          label="Save changes"
          size="md"
          type="submit"
          form={formId}
        />
      </CatalystApp>
    {:else}
      <Button
        colorScheme={ButtonColorScheme.GRAY}
        variant={ButtonVariant.OUTLINE}
        type="button"
        on:click
      >
        Cancel
      </Button>
      <Button
        form={formId}
        colorScheme={ButtonColorScheme.PRIMARY}
        disabled={isDisabled}
      >
        Save
      </Button>
    {/if}
  </div>
</Modal>

<style lang="postcss">
  .content > * + * {
    margin-top: 1rem;
  }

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

    &.new-style {
      margin-bottom: 1.5rem;

      & strong {
        color: #344054;
        font-size: 1rem;
        font-weight: 500;
        line-height: 1.5rem;
      }

      & div {
        color: #667085;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.25rem;
      }
    }
  }
  .title {
    font-size: 18px;
    font-weight: 500;
    line-height: 28px;
  }
  .divider {
    margin-bottom: 16px;
    margin-top: 0px;
    border: 1px solid #eaecf0;
    height: 1px;
    background-color: #eaecf0;
    width: 100%;

    &.new-style {
      display: none;
    }
  }
  .modal-footer-member > :global(*) + :global(*) {
    margin-left: 12px !important;
  }

  .modal-footer-member {
    display: flex;
    &.new-style {
      width: 100%;
      display: flex;
      justify-content: center;
    }
  }

  .toogle-container {
    align-items: center;
    margin-bottom: 1rem;

    & > :global(*) + :global(*) {
      margin-bottom: 0 !important;
    }
  }

  .inputs-container {
    & > :global(*) {
      width: 100%;
    }
  }

  @media screen and (min-width: 576px) {
    .inputs-container {
      & > :global(*) {
        width: 50%;
      }

      & > :global(*) + :global(*) {
        margin-left: 1rem !important;
      }

      &.new-style {
        & > :global(*) + :global(*) {
          margin-left: 0.5rem !important;
        }
      }
    }
  }

  .form-input {
    background: #ffffff;
    border-radius: 8px;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    color: #101828;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.875rem;
    width: 100%;
    &::placeholder {
      color: #667085;
    }
  }
</style>
