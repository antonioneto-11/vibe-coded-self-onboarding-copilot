<script lang="ts">
  import Spinner from 'Components/Common/Spinner.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import Form from 'Components/Common/Form/Form.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import HorizontalInputLabel from 'Components/Common/Form/HorizontalInputLabel.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {
    OPTIONS,
    onSubmit,
    tabDetails,
  } from 'Utility/companies/tabs/visibilities';
  import {tabVisibilitiesStore} from 'Store/engage/issuer/TabVisibilitiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {editingFormStore} from 'Store/companiesStore';

  const formId: string = 'tab-visibility-form';

  const getModulesData = async () => {
    if ($tabVisibilitiesStore === null)
      await tabVisibilitiesStore.setTabRules();
  };

  const learnMore: string =
    'https://help.dealmaker.tech/how-do-i-control-the-content-my-audience-sees-on-dealmaker-engage';

  const reloadInfo = async (): Promise<void> => {
    await tabVisibilitiesStore.setTabRules();
    editingFormStore.set(false);
  };

  const isLoading: boolean = false;

  const handleSubmit = (event: CustomEvent) => {
    editingFormStore.set(false);
    onSubmit(event);
  };
</script>

{#await getModulesData()}
  <Spinner />
{:then}
  <div class:module-visibility-content={!$newStyleStore}>
    <Form on:submit={handleSubmit} id={formId}>
      {#if !$newStyleStore}
        <div class="visibility-header separator">
          <div class="visibility-header-text">
            <h2 class="title">Tab visibility</h2>
            <p class="subtitle">
              Specify who in your audience can see certain sections of your
              page. <a href={learnMore} target="_blank">Learn more</a>
            </p>
          </div>
          <div class="header-buttons">
            <div
              class="btn btn-outline-primary"
              use:accessibilityClick={reloadInfo}
              on:keydown={() => {
                reloadInfo();
              }}
              role="button"
              tabindex="0"
            >
              Cancel
            </div>
            <Button label="Save" class="btn-primary" {isLoading} />
          </div>
        </div>
      {/if}
      {#each $tabVisibilitiesStore as tabVisibility}
        <div class="visibility-row" class:separator={!$newStyleStore}>
          <HorizontalInputLabel
            label={tabDetails[tabVisibility.tab].name}
            description={tabDetails[tabVisibility.tab].label}
          />
          <div
            class="visibility-field"
            style={$newStyleStore && 'margin-bottom: 1rem;'}
          >
            <Select
              items={OPTIONS}
              name={tabVisibility.tab}
              labelField="label"
              valueField="value"
              bind:value={tabVisibility.userType}
              bind:selectedLabel={tabVisibility.userType}
              disabled={!tabDetails[tabVisibility.tab].editable}
              newLayout={true}
            />
          </div>
        </div>
      {/each}
      {#if !$newStyleStore}
        <div class="footer-buttons">
          <div
            class="btn mx-2 btn-outline-primary"
            use:accessibilityClick={reloadInfo}
            on:keydown={() => {
              reloadInfo();
            }}
            role="button"
            tabindex="0"
          >
            Cancel
          </div>
          <Button label="Save" class="btn-primary" {isLoading} />
        </div>
      {/if}
    </Form>
  </div>
{/await}

{#if $newStyleStore}
  <CatalystApp>
    {#if $editingFormStore}
      <FloatingFormActions
        class="fixed bottom-6"
        primaryLabel="Save"
        primaryType="submit"
        {formId}
        secondaryAction
        on:secondary-action={() => reloadInfo()}
        secondaryLabel="Cancel"
      />
    {/if}
  </CatalystApp>
{/if}

<style>
  .module-visibility-content {
    margin-top: 1.875rem;
  }

  .title {
    font-size: Inter;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 1.25rem;

    & a {
      text-decoration: underline;
    }
  }

  .visibility-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .separator {
    margin-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
  }

  .visibility-row {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
  }

  .visibility-field {
    flex: 1;
    max-width: 32rem;
  }

  .footer-buttons {
    display: flex;
    justify-content: right;
  }
</style>
