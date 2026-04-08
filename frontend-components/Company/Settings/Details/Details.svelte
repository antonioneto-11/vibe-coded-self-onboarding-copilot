<script lang="ts">
  import {onMount} from 'svelte';
  import {ENTITY_TYPE} from 'Utility/companies/entity';
  import type {Company} from 'Utility/companies/entity';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {socialLinks} from 'Utility/companies/publicInfo/UpdateCompanyPublicInfo';
  import {companyEntity, currentOnboardingStep} from 'Store/companiesStore';
  import {companyDealsStore} from 'Store/engage/issuer/CompanyDealsStore';
  import {
    INDUSTRY,
    YEARS,
    onSubmit,
    validationSchema,
    goToTabVisibilityTab,
    dealsListWithDefault,
  } from 'Utility/companies/settings/details';
  import {
    companyPublicInfo,
    publicInfoStore,
  } from 'Store/engage/issuer/CompanyPublicInfoStore';
  import {recallInvestNowSetting} from 'Utility/companies/settings/investNow';
  import {newStyleStore} from 'Store/newStyleStore';
  import {editingFormStore} from 'Store/companiesStore';
  import {cn} from 'Catalyst/cn';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';

  let company: Company = {...$companyEntity};
  const initialValues = {...company};
  const formId = 'company-details-form';

  let isValid: boolean = false;
  let isLoading: boolean = false;

  const dispatchOnSubmit = (event: CustomEvent) => {
    editingFormStore.set(false);
    isLoading = true;
    companyEntity.set({...company});
    event.detail.data.company.entity = company.entity;
    onSubmit(event);
    isLoading = false;
  };

  const reloadInfo = async (): Promise<void> => {
    editingFormStore.set(false);
    company = {...company, ...$companyEntity};
    await publicInfoStore.getPublicInfo();
  };

  const handleInput = () => {
    editingFormStore.set(true);
  };

  onMount(async () => {
    company = {...company, ...$companyEntity};
    await companyDealsStore.getCompanyDeals(true);
    await publicInfoStore.getPublicInfo();
    $companyPublicInfo.activeDeal = recallInvestNowSetting($companyPublicInfo);
  });

  $: customLink = $companyPublicInfo.activeDeal === 'customLink';

  $: displaySharePriceLabel =
    $companyPublicInfo.allowDisplaySharePrice === 'true' ? 'Yes' : 'No';

  $: showDisplaySharePrice = !['none', 'customLink', null, ''].includes(
    $companyPublicInfo.activeDeal
  );
</script>

<div class={cn('company-details', $newStyleStore ? 'mt-0' : '')}>
  <Form
    id={formId}
    schema={validationSchema}
    on:submit={dispatchOnSubmit}
    on:input={handleInput}
    {initialValues}
    bind:valid={isValid}
  >
    <div class={cn($newStyleStore && 'new-container')}>
      <div
        class={cn('company-header', $newStyleStore ? 'new-style' : 'separator')}
      >
        <div class="header-text">
          <h2 class={cn('title', $newStyleStore && 'new-style')}>
            {$newStyleStore ? 'Company details' : 'Company Details'}
          </h2>
          {#if !$newStyleStore}
            <p class="subtitle">
              Update public information about your company.
            </p>
          {/if}
        </div>
        {#if !$newStyleStore}
          <div class="header-buttons">
            <div
              data-testid="reset-button"
              class="btn btn-outline-primary"
              use:accessibilityClick={reloadInfo}
            >
              Cancel
            </div>
            <Button
              label="Save"
              class="btn-primary"
              {isLoading}
              disabled={!isValid}
            />
          </div>
        {/if}
      </div>
      <div
        class={cn(
          'form-row single-row',
          $newStyleStore ? 'new-style' : 'separator'
        )}
      >
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Entity type' : 'Entity Type'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Select
            defaultFirst
            name="company.entity"
            items={ENTITY_TYPE}
            labelField="label"
            valueField="value"
            bind:value={company.entity}
            selectedLabel={company.entity}
            newLayout={true}
          />
        </div>
      </div>
      <div
        class={cn(
          'form-row single-row',
          $newStyleStore ? 'new-style' : 'separator'
        )}
      >
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Entity name' : 'Entity Name'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Input
            name="company.name"
            type="text"
            placeholder="Enter the entity name"
            bind:value={company.name}
            isFocused={'company.name' === $currentOnboardingStep.field}
          />
        </div>
      </div>

      <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          Email
          {#if !$newStyleStore}
            <small class="mr-2 form-text text-muted" data-testid="help-text">
              Make it easy for investors to reach you
            </small>
          {/if}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Input
            name="company.reply_email"
            type="email"
            placeholder="Your company's email address"
            bind:value={company.reply_email}
            isFocused={'company.reply_email' === $currentOnboardingStep.field}
          />
        </div>
      </div>

      <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Invest now button' : 'Invest Now Button'}
          {#if $newStyleStore}
            <small
              class={cn(
                'mr-2 form-text text-muted',
                $newStyleStore && 'new-style'
              )}
              data-testid="help-text"
            >
              Select active deal to direct users to invest. To ensure the Invest
              Now button is available to the right audience, check your tab
              visibility settings
            </small>
          {:else}
            <small class="mr-2 form-text text-muted" data-testid="help-text">
              To ensure the Invest Now button is available to the right
              audience, check your
              <button
                class="btn btn-link tab-visibility-link"
                on:click={goToTabVisibilityTab}
              >
                Tab Visibility
              </button>
              settings
            </small>
          {/if}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Select
            placeholder="Select Deal"
            name="company.active_deal"
            items={dealsListWithDefault($companyDealsStore)}
            labelField="title"
            valueField="id"
            bind:value={$companyPublicInfo.activeDeal}
            bind:selectedLabel={$companyPublicInfo.activeDealLabel}
          />
        </div>
      </div>

      {#if customLink}
        <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
          <div class={cn('form-label', $newStyleStore && 'new-style')}>
            Invest Now Button Invest Link
            <small
              class={cn(
                'mr-2 form-text text-muted',
                $newStyleStore && 'new-style'
              )}
              data-testid="help-text"
            >
              Please provide a link for the Invest Now button to appear.
            </small>
          </div>
          <div class={cn('form-field', $newStyleStore && 'new-style')}>
            <Input
              name="companyPublicInfo.customInvestUrl"
              type="text"
              placeholder="Website"
              bind:value={$companyPublicInfo.customInvestUrl}
              newLayout={true}
            />
          </div>
        </div>
      {/if}
      {#if showDisplaySharePrice}
        <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
          <div class={cn('form-label', $newStyleStore && 'new-style')}>
            Display Current Share Price
            <small
              class={cn(
                'mr-2 form-text text-muted',
                $newStyleStore && 'new-style'
              )}
              data-testid="help-text"
            >
              Use this setting to show the share price to investors from the
              offering selected for the Invest Now button.
            </small>
          </div>
          <div class={cn('form-field', $newStyleStore && 'new-style')}>
            <Select
              placeholder="No"
              name="companyPublicInfo.allow_display_share_price"
              items={[
                {id: false, title: 'No'},
                {id: true, title: 'Yes'},
              ]}
              labelField="title"
              valueField="id"
              bind:value={$companyPublicInfo.allowDisplaySharePrice}
              bind:selectedLabel={displaySharePriceLabel}
            />
          </div>
        </div>
      {/if}
      <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Company website' : 'Company Website'}
          <small
            class={cn(
              'mr-2 form-text text-muted',
              $newStyleStore && 'new-style'
            )}
            data-testid="help-text"
          >
            Bring traffic to your website, and build trust with future investors
          </small>
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Input
            name="company.company_url"
            type="text"
            placeholder="Your company's Company Website"
            bind:value={company.company_url}
            newLayout={true}
            isFocused={'company.company_url' === $currentOnboardingStep.field}
          />
        </div>
      </div>

      <div class={cn('form-row', $newStyleStore ? 'new-style' : 'separator')}>
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Entity description' : 'Entity Description'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <TextArea
            name="company.description"
            rows={5}
            placeholder="Enter a short description that equity holders will see"
            bind:value={company.description}
            isFocused={'company.description' === $currentOnboardingStep.field}
          />
        </div>
      </div>

      <div
        class={cn(
          'form-row single-row',
          $newStyleStore ? 'new-style' : 'separator'
        )}
      >
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Primary industry' : 'Primary Industry'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Select
            name="company.primary_industry"
            defaultFirst
            placeholder="Select Primary Industry"
            items={INDUSTRY}
            labelField="label"
            valueField="value"
            bind:value={$companyPublicInfo.primaryIndustry}
            bind:selectedLabel={$companyPublicInfo.primaryIndustry}
          />
        </div>
      </div>

      <div
        class={cn(
          'form-row single-row',
          $newStyleStore ? 'new-style' : 'separator'
        )}
      >
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Year founded' : 'Year Founded'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Select
            name="company.founded"
            defaultFirst
            placeholder="Select Year Founded"
            items={YEARS}
            labelField="label"
            valueField="value"
            bind:value={$companyPublicInfo.founded}
            bind:selectedLabel={$companyPublicInfo.founded}
          />
        </div>
      </div>

      <div
        class={cn(
          'form-row single-row',
          $newStyleStore ? 'new-style' : 'separator',
          $newStyleStore && 'mb-0'
        )}
      >
        <div class={cn('form-label', $newStyleStore && 'new-style')}>
          {$newStyleStore ? 'Company headquarters' : 'Company Headquarters'}
        </div>
        <div class={cn('form-field', $newStyleStore && 'new-style')}>
          <Input
            type="text"
            name="public.companyHq"
            placeholder="Enter Company Headquarters"
            bind:value={$companyPublicInfo.companyHq}
          />
        </div>
      </div>
    </div>

    <div class={cn($newStyleStore && 'new-container mt-3')}>
      <div class="header-text">
        <h2
          class={cn('title', $newStyleStore && 'new-style social-media-title')}
        >
          {$newStyleStore
            ? 'Share your social media'
            : 'Share Your Social Media'}
        </h2>
        {#if !$newStyleStore}
          <p class="subtitle">
            Share your company’s social media with your members and visitors
          </p>
        {/if}
      </div>
      {#each socialLinks as social, i}
        {@const isLast = i === socialLinks.length - 1}
        <div
          class={cn(
            'form-row single-row',
            $newStyleStore && 'new-style',
            $newStyleStore && isLast && 'mb-0'
          )}
        >
          <div class={cn('form-label', $newStyleStore && 'new-style')}>
            {capitalizeFirstLetter(social)}
          </div>
          <div
            class={cn('form-field', $newStyleStore && 'new-style')}
            data-testid={`public.${social}`}
          >
            <Input
              name={`public.${social}`}
              type="text"
              placeholder={`Enter ${capitalizeFirstLetter(social)} URL`}
              bind:value={$companyPublicInfo[social]}
            />
          </div>
        </div>
      {/each}
      {#if !$newStyleStore}
        <div class="footer-buttons">
          <div
            class="mx-2 btn btn-outline-primary"
            use:accessibilityClick={reloadInfo}
          >
            Cancel
          </div>
          <Button
            label="Save"
            class="btn-primary"
            {isLoading}
            disabled={!isValid}
          />
        </div>
      {/if}
    </div>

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
  </Form>
</div>

<style lang="postcss">
  .new-container {
    border: 1px solid #eaecf0;
    border-radius: 16px;
    padding: 1.5rem;
  }

  .social-media-title {
    border-bottom: 1px solid #eaecf0;
    margin-bottom: 1.5rem;
    padding-bottom: 0.5rem;
  }

  .company-details {
    margin-top: 1.875rem;
  }

  .new-style[data-testid='help-text'] {
    color: #667085 !important;
    font-size: 14px;
    line-height: 1.42857;
    margin: 0 !important;
  }

  .title {
    font-size: Inter;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;

    &.new-style {
      color: #354764;
      font-size: 1rem;
      line-height: 1.75;
    }
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 1.25rem;
  }

  .company-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &.new-style {
      border-bottom: 1px solid #eaecf0;
      margin-bottom: 1.5rem;
    }
  }

  .separator {
    margin-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
  }

  .form-row {
    display: flex;
    flex-direction: row;
    align-items: flex-start;

    &.new-style {
      gap: 1rem;
      margin: 0;
      margin-bottom: 1.5rem;
    }
  }

  .form-label {
    font-size: 0.875rem;
    color: #344054;
    font-weight: 400;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
    max-width: 17.5rem;
    flex: 1;
    margin-left: 1rem;

    &.new-style {
      align-self: flex-start;
      color: #1d2939;
      font-weight: 500;
      line-height: 1.42857;
      margin: 0;
      margin-top: 0.625rem;
      max-width: none;
    }
  }

  .form-field {
    flex: 1;
    max-width: 32rem;

    &.new-style {
      max-width: none;

      & > :global(.form-group) {
        margin: 0;
      }

      & :global(input),
      & :global(textarea) {
        border: 1px solid #d0d5dd;
        box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
        color: #101828;
        font-size: 1rem;
        line-height: 1.5;
        padding: 0.5rem 0.75rem !important;
        resize: none;
      }

      & :global(textarea) {
        border-radius: 4px;
        padding: 0.625rem 0.875rem !important;
      }

      & :global(.append) {
        align-items: center;
        display: flex;
      }
    }
  }

  .footer-buttons {
    display: flex;
    justify-content: right;
  }

  .tab-visibility-link {
    font-size: inherit;
    text-decoration: underline;
    padding: 0;
  }
</style>
