<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';

  const readMore: string =
    'https://help.dealmaker.tech/create-a-google-tag-manager-account';
</script>

<div class="gtm-component" data-testId="gtm-setup-component">
  <Form>
    <div class="custom-header separator">
      <div class="header-text">
        <h2 class="title">Google Tag Manager Setup</h2>
        <p class="subtitle" data-testId="header-subtitle">
          Paste your Google Tag Manager (GTM) Account ID here to allow your
          Google Tag Manager account to retrieve events from your reservation
          campaign. Your Account ID will have the format "GTM-XXXXXXXX". <a
            href={readMore}
            target="_blank"
            data-testId="read-more-link"><u>Read More</u></a
          > about setting up a Google Tag Manager account with DealMaker.
        </p>
      </div>
      <div class="header-buttons">
        <Button id="header-cancel" label="Cancel" class="btn-outline-primary" />
        <Button id="header-save" label="Save" class="btn-primary" />
      </div>
    </div>

    <Input name="gtm_account_id" placeholder="GTM-XXXXXXX" />
    <Checkbox name="enable_gtm" label="Enable server side tagging" />
  </Form>
</div>

<style>
  .gtm-component {
    margin-top: 1.875rem;
  }

  .custom-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem;
  }

  .separator {
    margin-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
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
  }
</style>
