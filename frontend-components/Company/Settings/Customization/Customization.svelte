<script lang="ts">
  import {onMount} from 'svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import DragAndDropInput from 'Components/Common/Form/DragAndDropFileInput/DragAndDropInput.svelte';
  import ColorPicker from 'Components/Common/Form/ColorPicker.svelte';
  import {
    onSubmit,
    validationSchema,
  } from 'Utility/companies/customization/customization';
  import type {ImagesDeleteRules} from 'Utility/companies/customization/customization';
  import type {Company} from 'Utility/companies/entity';
  import {currentCompany, currentOnboardingStep} from 'Store/companiesStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {newStyleStore} from 'Store/newStyleStore';
  import {cn} from 'Catalyst/cn';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';
  import {editingFormStore} from 'Store/companiesStore';

  const formId = 'customization-form';

  export let company: Company = {
    name: '',
  };

  let _logoFileInput: DragAndDropInput;
  let _bannerFileInput: DragAndDropInput;
  let _backgroundFileInput: DragAndDropInput;
  let _faviconFileInput: DragAndDropInput;
  let action: string = '';
  let isLoading: boolean = false;

  const deleteImageAttributes: ImagesDeleteRules = {
    'company[delete_logo]': false,
    'company[delete_banner]': false,
    'company[delete_background]': false,
    'company[delete_favicon_image]': false,
  };

  onMount(() => {
    if (!company.id) {
      action = 'edit';
    }
  });

  const resetImage = () => {
    _logoFileInput.reset();
    _bannerFileInput.reset();
    _backgroundFileInput.reset();
    _faviconFileInput.reset();
  };

  const resetDeleteRules = (): void => {
    Object.entries(deleteImageAttributes).forEach(([key, value]) => {
      if (value) {
        deleteImageAttributes[key] = false;
      }
    });
  };

  const reloadInfo = async (): Promise<void> => {
    editingFormStore.set(false);
    company = {
      ...company,
      logo_file_name: $currentCompany.logoFileName,
      logo_url: $currentCompany.logoUrl,
      banner_file_name: $currentCompany.bannerFileName,
      banner_url: $currentCompany.bannerUrl,
      background_file_name: $currentCompany.backgroundFileName,
      background_url: $currentCompany.backgroundUrl,
      primary_color: $currentCompany.primaryColor,
    };

    resetImage();
    resetDeleteRules();
  };

  const handleSubmit = async (event: CustomEvent): Promise<void> => {
    editingFormStore.set(false);
    isLoading = true;
    await onSubmit(event, deleteImageAttributes);
    isLoading = false;
  };

  const handleInput = () => {
    editingFormStore.set(true);
  };
</script>

<div class={cn(!$newStyleStore && 'custom-details')}>
  <Form
    id={formId}
    {validationSchema}
    returnEmptyData={action === 'edit'}
    groupData
    on:submit={handleSubmit}
    on:input={handleInput}
  >
    <div class={cn('custom-header separator', $newStyleStore && 'new-style')}>
      <div class="custom-header-text">
        <h2 class={cn('title', $newStyleStore && 'new-style')}>
          Customization
        </h2>
        <p class={cn('subtitle', $newStyleStore && 'new-style')}>
          View and manage company branding on the portal and communications.
        </p>
      </div>
      {#if !$newStyleStore}
        <div class="header-buttons">
          <div
            class="btn btn-outline-primary"
            use:accessibilityClick={reloadInfo}
          >
            Cancel
          </div>
          <Button label="Save" class="btn-primary" {isLoading} />
        </div>
      {/if}
    </div>

    <div
      class={cn(
        'custom-row',
        $newStyleStore && 'mb-4',
        !$newStyleStore && 'separator'
      )}
    >
      <div class={cn('custom-row-label', $newStyleStore && 'new-style')}>
        {$newStyleStore ? 'Company logo' : 'Company Logo'}
        <small class="mr-2 form-text text-muted">
          Portal and communications company logo
        </small>
      </div>
      <div class={cn('custom-field', $newStyleStore && 'new-style')}>
        <DragAndDropInput
          name="company.logo_image"
          accept=".svg, .png, .jpg, .gif"
          bind:this={_logoFileInput}
          bind:checked={deleteImageAttributes['company[delete_logo]']}
          defaultFileName={company.logo_file_name}
          isFocused={'company.logo_image' === $currentOnboardingStep.field}
          imageUrl={company.logo_url}
          hasPreview={true}
          acceptedFormatLabel="SVG, PNG, JPG or GIF (rec. 400x400px)"
        />
      </div>
    </div>

    <div
      class={cn(
        'custom-row',
        $newStyleStore && 'mb-4',
        !$newStyleStore && 'separator'
      )}
    >
      <div class={cn('custom-row-label', $newStyleStore && 'new-style')}>
        {$newStyleStore ? 'Engage portal banner' : 'Engage Portal Banner'}
        <small class="mr-2 form-text text-muted">
          Personalize the Engage portal landing page banner
        </small>
      </div>
      <div class={cn('custom-field', $newStyleStore && 'new-style')}>
        <DragAndDropInput
          name="company.banner_image"
          accept=".svg, .png, .jpg, .gif"
          bind:this={_bannerFileInput}
          bind:checked={deleteImageAttributes['company[delete_banner]']}
          defaultFileName={company.banner_file_name}
          imageUrl={company.banner_url}
          hasPreview={true}
          isFocused={'company.banner_image' === $currentOnboardingStep.field}
          acceptedFormatLabel="SVG, PNG, JPG or GIF (rec.1000x200px)"
        />
      </div>
    </div>

    <div
      class={cn(
        'custom-row',
        $newStyleStore && 'mb-4',
        !$newStyleStore && 'separator'
      )}
    >
      <div class={cn('custom-row-label', $newStyleStore && 'new-style')}>
        {$newStyleStore ? 'Company background' : 'Company Background'}
        <small class="mr-2 form-text text-muted">
          Personalize the company's background
        </small>
      </div>
      <div class={cn('custom-field', $newStyleStore && 'new-style')}>
        <DragAndDropInput
          name="company.background"
          accept=".svg, .png, .jpg"
          bind:this={_backgroundFileInput}
          bind:checked={deleteImageAttributes['company[delete_background]']}
          defaultFileName={company.background_file_name}
          imageUrl={company.background_url}
          hasPreview
          acceptedFormatLabel="SVG, PNG or JPG (rec.1600x1000px)"
        />
      </div>
    </div>

    <div
      class={cn(
        'custom-row',
        $newStyleStore && 'mb-4',
        !$newStyleStore && 'separator'
      )}
    >
      <div class={cn('custom-row-label', $newStyleStore && 'new-style')}>
        Favicon
        <small class="mr-2 form-text text-muted">
          Help your brand stand out
        </small>
      </div>
      <div class={cn('custom-field', $newStyleStore && 'new-style')}>
        <DragAndDropInput
          name="company.favicon_image"
          accept="image/png"
          bind:this={_faviconFileInput}
          bind:checked={deleteImageAttributes['company[delete_favicon_image]']}
          defaultFileName={company.favicon_image_file_name}
          imageUrl={company.favicon_image_url}
          hasPreview={true}
          acceptedFormatLabel="PNG (max. 32x32px)"
        />
      </div>
    </div>

    <div class={cn('custom-row', !$newStyleStore && 'separator')}>
      <div class={cn('custom-row-label', $newStyleStore && 'new-style')}>
        {$newStyleStore ? 'Company color' : 'Company Color'}
      </div>
      <div
        class={cn('custom-field', $newStyleStore && 'new-style')}
        data-testid="color-picker"
      >
        <ColorPicker
          name="company.primary_color"
          placeholder="#29A39B"
          labelClass="text-sm"
          bind:value={company.primary_color}
          customPicker={true}
          isFocused={'company.primary_color' === $currentOnboardingStep.field}
        />
      </div>
    </div>
    {#if !$newStyleStore}
      <div class="footer-buttons">
        <div
          class="mx-2 btn btn-outline-primary"
          use:accessibilityClick={reloadInfo}
        >
          Cancel
        </div>
        <Button label="Save" class="btn-primary" {isLoading} />
      </div>
    {/if}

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
  .custom-details {
    margin-top: 1.875rem;
  }

  .custom-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    &.new-style {
      margin-bottom: 1.5rem;
    }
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
      margin: 0;
    }
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 1.25rem;

    &.new-style {
      color: #667085;
      font-size: 0.875rem;
      line-height: 1.42857;
      margin-bottom: 0.5rem;
    }
  }

  .separator {
    margin-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
  }

  .custom-row {
    display: flex;
    flex-direction: row;
  }

  .custom-row-label {
    font-size: 0.875rem;
    color: #344054;
    font-weight: 500;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
    max-width: 17.5rem;
    flex: 1;
    margin-left: 1rem;

    &.new-style {
      color: #1d2939;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.42857;
      margin: 0;
      max-width: none;
      width: 50%;

      & > small {
        color: #667085 !important;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.42857;
        margin: 0 !important;
      }
    }
  }

  .custom-field {
    flex: 1;
    max-width: 32rem;

    &.new-style {
      max-width: none;
      width: 50%;
    }
  }

  .footer-buttons {
    display: flex;
    justify-content: right;
  }
</style>
