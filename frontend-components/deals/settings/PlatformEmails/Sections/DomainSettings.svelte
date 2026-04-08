<script lang="ts">
  import {onMount} from 'svelte';
  import {
    domainSettingsStore,
    editing,
  } from 'Store/deals/settings/PlatformEmails/domainSettingsStore';
  import {Card} from 'Catalyst/components/Card';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {TextInput} from 'Catalyst/components/TextInput';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import * as yup from 'yup';
  import {writable, type Writable} from 'svelte/store';
  import {FormControl} from 'Catalyst/components/FormControl';

  export let dealId: number;
  export let companyId: number;
  export let formId: string;
  export let canEditDomainSettings: boolean = false;

  let isLoading = false;
  let buttonVisible: boolean = false;
  let errorList: Writable<Record<string, boolean>> = writable({});

  onMount(async () => {
    if (!canEditDomainSettings) {
      editing.set(false);
    }
    isLoading = true;
    await domainSettingsStore.loadDomainSettings(dealId);
    isLoading = false;
  });

  const toggleEditing = state => {
    editing.set(state);
  };

  const save = async () => {
    if (await domainSettingsStore.save(dealId)) toggleEditing(false);
  };

  $: hasAuthenticatedDomain =
    $domainSettingsStore?.authenticatedDomains &&
    $domainSettingsStore?.authenticatedDomains.length > 0;

  $: validationSchema = hasAuthenticatedDomain
    ? yup.object().shape({
        senderEmail: yup
          .string()
          .matches(
            new RegExp(
              `@${$domainSettingsStore?.authenticatedDomains.join('|')}$`
            ),
            {
              message: `Sender email must end with ${$domainSettingsStore?.authenticatedDomains.join(
                ' or '
              )} domain.`,
              excludeEmptyString: true,
            }
          )
          .email()
          .label('Sender email'),
      })
    : yup.object().shape({});
</script>

{#if !isLoading}
  <Card
    on:mouseenter={() => (buttonVisible = true)}
    on:mouseleave={() => (buttonVisible = false)}
    data-testid="domain-settings-section"
  >
    <div class="content-container">
      <div class="header-container">
        <div class="title-container">
          <span class="title">Set sender email</span>
          {#if !hasAuthenticatedDomain}
            <span class="sub-title"
              >You may only set an address from your verified domain. If you
              want your investors to receive communications from a different
              email domain, click
              <a href="/companies/{companyId}?tab=Settings" class="link">here</a
              > to get it verified.</span
            >
          {:else}
            <span class="sub-title"
              >Set the address from which your investors will receive and reply
              to communications.</span
            >
          {/if}
        </div>
        {#if canEditDomainSettings}
          <div
            class="button-container"
            class:button-visible={buttonVisible && !$editing}
            data-testid="domain-settings-edit-button-container"
          >
            <IconButton
              style="tonal"
              size="sm"
              icon="edit"
              on:click={() => toggleEditing(true)}
              data-testid="domain-settings-edit-button"
              disabled={$editing}
            />
          </div>
        {/if}
      </div>
      <div class="divider" data-testid="divider" />
      {#if $editing && canEditDomainSettings}
        <Form
          class="flex flex-column justify-center gap-4 self-stretch"
          on:submit={save}
          validateOnBlur
          id={formId}
          schema={validationSchema}
          bind:errorList
        >
          <FormControl forName="senderName">
            <span class="input-label">Sender name</span>
            <TextInput
              bind:value={$domainSettingsStore.senderName}
              id="sender-name"
              name="senderName"
            />
          </FormControl>
          <FormControl forName="senderEmail">
            <span class="input-label">Sender email</span>
            <TextInput
              id="sender-email"
              bind:value={$domainSettingsStore.senderEmail}
              disabled={!hasAuthenticatedDomain}
              name="senderEmail"
              invalid={$errorList['senderEmail']}
            />
          </FormControl>
        </Form>
      {:else}
        <div class="information">
          <div class="information-item">
            <span class="information-title">Sender name</span>
            {#if $domainSettingsStore?.senderName}
              <span class="information-value"
                >{$domainSettingsStore.senderName}</span
              >
            {:else}
              <span class="information-value">&nbsp;</span>
            {/if}
          </div>
          <div class="information-item">
            <span class="information-title">Sender email</span>
            {#if $domainSettingsStore?.senderEmail}
              <span class="information-value"
                >{$domainSettingsStore.senderEmail}</span
              >
            {:else}
              <span class="information-value">&nbsp;</span>
            {/if}
          </div>
        </div>
      {/if}
    </div>
  </Card>
{/if}

<style lang="scss">
  .title-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;
  }

  .title {
    color: #344054;
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5rem;
  }

  .sub-title {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .link {
    color: #2e9990;
    font-weight: 600;
  }

  .information {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 1rem;
    align-self: stretch;
  }

  .information-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
  }

  .information-title {
    align-self: stretch;
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .information-value {
    align-self: stretch;
    color: #344054;
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5rem;
  }

  .content-container {
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 1rem;
    display: flex;
  }

  .header-container {
    display: flex;
    align-items: center;
    gap: 1rem;
    align-self: stretch;
  }

  .divider {
    width: 100%;
    height: 1px;
    background: #eaecf0;
  }

  .button-container {
    opacity: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    & :global(button) {
      cursor: default;
    }
  }

  .button-visible {
    opacity: inherit;

    & :global(button) {
      cursor: pointer;
    }
  }

  .input-label {
    color: #344054;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }
</style>
