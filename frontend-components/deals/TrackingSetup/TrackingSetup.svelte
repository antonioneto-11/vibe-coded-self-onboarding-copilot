<script lang="ts">
  import {onMount, onDestroy} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {trackingSetupStore} from 'Store/deals/settings/TrackingSetup/trackingSetupStore';
  import type {TrackingSetupData} from 'Utility/deals/settings/TrackingSetup';

  export let dealId: number;
  export let trackingSetup: TrackingSetupData;
  export let googleConnected: boolean;
  export let facebookConnected: boolean = false;
  export let googleOauthUrl: string;
  export let facebookOauthUrl: string = '';

  let selectedGtmAccountId = trackingSetup.gtm_account_id || '';
  let selectedGtmContainerId = trackingSetup.gtm_container_id || '';
  let selectedGa4MeasurementId = trackingSetup.ga4_measurement_id || '';
  let selectedFacebookPixelId = trackingSetup.facebook_pixel_id || '';
  let createNewContainer = false;
  let createNewPixel = false;

  $: currentStep = determineStep(
    $trackingSetupStore.trackingSetup?.status,
    $trackingSetupStore.googleConnected
  );
  $: selectedAccount = $trackingSetupStore.gtmAccounts.find(
    a => a.id === selectedGtmAccountId
  );
  $: containers = selectedAccount?.containers || [];
  $: selectedContainer = containers.find(c => c.id === selectedGtmContainerId);

  const determineStep = (
    status: string,
    connected: boolean
  ): 'connect' | 'configure' | 'complete' => {
    if (!connected) return 'connect';
    if (status === 'completed') return 'complete';
    return 'configure';
  };

  const handleSaveAndConfigure = async () => {
    if (!selectedGtmAccountId || !selectedGa4MeasurementId) {
      alertStore.setError(
        new Error('Please select a GTM account and GA4 measurement ID')
      );
      return;
    }

    if (!createNewContainer && !selectedGtmContainerId) {
      alertStore.setError(
        new Error('Please select a GTM container or choose to create a new one')
      );
      return;
    }

    const selectedPixel = $trackingSetupStore.facebookPixels.find(
      p => p.id === selectedFacebookPixelId
    );

    await trackingSetupStore.saveConfiguration(dealId, {
      gtm_account_id: selectedGtmAccountId,
      gtm_container_id: createNewContainer ? null : selectedGtmContainerId,
      gtm_container_public_id: createNewContainer
        ? null
        : selectedContainer?.public_id,
      ga4_measurement_id: selectedGa4MeasurementId,
      facebook_pixel_id: createNewPixel
        ? null
        : selectedFacebookPixelId || null,
      facebook_pixel_name: createNewPixel ? null : selectedPixel?.name || null,
      configuration: {
        create_new_container: createNewContainer,
        create_new_pixel: createNewPixel,
      },
    });
  };

  const openGtmWorkspace = () => {
    const setup = $trackingSetupStore.trackingSetup;
    if (
      setup?.gtm_workspace_id &&
      setup?.gtm_account_id &&
      setup?.gtm_container_id
    ) {
      const url = `https://tagmanager.google.com/#/container/accounts/${setup.gtm_account_id}/containers/${setup.gtm_container_id}/workspaces/${setup.gtm_workspace_id}`;
      window.open(url, '_blank');
    }
  };

  onMount(() => {
    trackingSetupStore.initialize(
      trackingSetup,
      googleConnected,
      facebookConnected
    );

    if (googleConnected) {
      trackingSetupStore.loadConnectedAccounts(dealId);
    }
  });

  onDestroy(() => {
    trackingSetupStore.reset();
  });
</script>

<CatalystApp>
  <div class="tracking-setup">
    <div class="tracking-setup__header">
      <h1 class="tracking-setup__title">GTM Setup</h1>
      <p class="tracking-setup__description">
        Connect your Google account to automatically configure Google Tag
        Manager with GA4 tracking for your investment funnel.
      </p>
    </div>

    {#if $trackingSetupStore.trackingSetup?.error_message && currentStep !== 'complete'}
      <SectionNotice style="filled" semantic="error" class="mb-4">
        <p>{$trackingSetupStore.trackingSetup.error_message}</p>
      </SectionNotice>
    {/if}

    <div class="tracking-setup__steps">
      <!-- Step 1: Connect Accounts -->
      <div
        class="tracking-setup__step"
        class:tracking-setup__step--active={currentStep === 'connect'}
        class:tracking-setup__step--completed={currentStep !== 'connect'}
      >
        <div class="tracking-setup__step-header">
          <div
            class="tracking-setup__step-number"
            class:tracking-setup__step-number--completed={currentStep !==
              'connect'}
          >
            {#if currentStep !== 'connect'}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.5 4.5L6 12L2.5 8.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            {:else}
              1
            {/if}
          </div>
          <h2 class="tracking-setup__step-title">Connect Accounts</h2>
        </div>

        {#if currentStep === 'connect' || currentStep === 'configure'}
          <div class="tracking-setup__step-content">
            <p class="tracking-setup__step-description">
              Connect your accounts to grant DealMaker access to Google Tag
              Manager, Google Analytics, and Facebook Pixel.
            </p>
            <div class="tracking-setup__providers">
              <div class="tracking-setup__provider">
                <div class="tracking-setup__provider-info">
                  <span class="tracking-setup__provider-name">Google</span>
                  <span class="tracking-setup__provider-desc">GTM & GA4</span>
                </div>
                {#if $trackingSetupStore.googleConnected}
                  <span
                    class="tracking-setup__provider-badge tracking-setup__provider-badge--connected"
                    >Connected</span
                  >
                {:else}
                  <Button
                    href={googleOauthUrl}
                    style="filled"
                    type="button"
                    size="sm"
                  >
                    Connect
                  </Button>
                {/if}
              </div>
              <div class="tracking-setup__provider">
                <div class="tracking-setup__provider-info">
                  <span class="tracking-setup__provider-name">Facebook</span>
                  <span class="tracking-setup__provider-desc"
                    >Pixel (Optional)</span
                  >
                </div>
                {#if $trackingSetupStore.facebookConnected}
                  <span
                    class="tracking-setup__provider-badge tracking-setup__provider-badge--connected"
                    >Connected</span
                  >
                {:else}
                  <Button
                    href={facebookOauthUrl}
                    style="outlined"
                    type="button"
                    size="sm"
                  >
                    Connect
                  </Button>
                {/if}
              </div>
            </div>
          </div>
        {/if}
      </div>

      <!-- Step 2: Configure GTM -->
      <div
        class="tracking-setup__step"
        class:tracking-setup__step--active={currentStep === 'configure'}
        class:tracking-setup__step--completed={currentStep === 'complete'}
        class:tracking-setup__step--disabled={currentStep === 'connect'}
      >
        <div class="tracking-setup__step-header">
          <div
            class="tracking-setup__step-number"
            class:tracking-setup__step-number--completed={currentStep ===
              'complete'}
          >
            {#if currentStep === 'complete'}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.5 4.5L6 12L2.5 8.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            {:else}
              2
            {/if}
          </div>
          <h2 class="tracking-setup__step-title">Configure GTM</h2>
        </div>

        {#if currentStep === 'configure'}
          <div class="tracking-setup__step-content">
            {#if $trackingSetupStore.loadingAccounts}
              <p>Loading accounts...</p>
            {:else}
              <div class="tracking-setup__form">
                <div class="tracking-setup__field">
                  <label for="gtm-account" class="tracking-setup__label"
                    >GTM Account</label
                  >
                  <select
                    id="gtm-account"
                    class="tracking-setup__select"
                    bind:value={selectedGtmAccountId}
                    on:change={() => {
                      selectedGtmContainerId = '';
                    }}
                  >
                    <option value="">Select an account</option>
                    {#each $trackingSetupStore.gtmAccounts as account}
                      <option value={account.id}>{account.name}</option>
                    {/each}
                  </select>
                </div>

                {#if selectedGtmAccountId}
                  <div class="tracking-setup__field">
                    <label class="tracking-setup__checkbox-label">
                      <input
                        type="checkbox"
                        bind:checked={createNewContainer}
                      />
                      Create new container
                    </label>
                  </div>

                  {#if !createNewContainer}
                    <div class="tracking-setup__field">
                      <label for="gtm-container" class="tracking-setup__label"
                        >GTM Container</label
                      >
                      <select
                        id="gtm-container"
                        class="tracking-setup__select"
                        bind:value={selectedGtmContainerId}
                      >
                        <option value="">Select a container</option>
                        {#each containers as container}
                          <option value={container.id}
                            >{container.name} ({container.public_id})</option
                          >
                        {/each}
                      </select>
                    </div>
                  {/if}
                {/if}

                <div class="tracking-setup__field">
                  <label for="ga4-measurement" class="tracking-setup__label"
                    >GA4 Measurement ID</label
                  >
                  <select
                    id="ga4-measurement"
                    class="tracking-setup__select"
                    bind:value={selectedGa4MeasurementId}
                  >
                    <option value="">Select a measurement ID</option>
                    {#each $trackingSetupStore.ga4Properties as property}
                      {#each property.streams as stream}
                        {#if stream.measurement_id}
                          <option value={stream.measurement_id}>
                            {stream.measurement_id} - {property.property_name} ({stream.stream_name})
                          </option>
                        {/if}
                      {/each}
                    {/each}
                  </select>
                </div>

                {#if $trackingSetupStore.facebookConnected}
                  <div class="tracking-setup__field">
                    <label class="tracking-setup__checkbox-label">
                      <input type="checkbox" bind:checked={createNewPixel} />
                      Create new Facebook Pixel
                    </label>
                  </div>

                  {#if !createNewPixel}
                    <div class="tracking-setup__field">
                      <label for="facebook-pixel" class="tracking-setup__label"
                        >Facebook Pixel (Optional)</label
                      >
                      <select
                        id="facebook-pixel"
                        class="tracking-setup__select"
                        bind:value={selectedFacebookPixelId}
                      >
                        <option value="">Select a pixel (optional)</option>
                        {#each $trackingSetupStore.facebookPixels as pixel}
                          <option value={pixel.id}>
                            {pixel.name} ({pixel.id})
                          </option>
                        {/each}
                      </select>
                    </div>
                  {/if}
                {/if}

                <div class="tracking-setup__actions">
                  <Button
                    style="filled"
                    type="button"
                    on:click={handleSaveAndConfigure}
                    disabled={$trackingSetupStore.loading}
                  >
                    {$trackingSetupStore.loading
                      ? 'Configuring...'
                      : 'Configure GTM'}
                  </Button>
                </div>
              </div>
            {/if}
          </div>
        {/if}
      </div>

      <!-- Step 3: Complete -->
      <div
        class="tracking-setup__step"
        class:tracking-setup__step--active={currentStep === 'complete'}
        class:tracking-setup__step--disabled={currentStep !== 'complete'}
      >
        <div class="tracking-setup__step-header">
          <div
            class="tracking-setup__step-number"
            class:tracking-setup__step-number--completed={currentStep ===
              'complete'}
          >
            {#if currentStep === 'complete'}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.5 4.5L6 12L2.5 8.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            {:else}
              3
            {/if}
          </div>
          <h2 class="tracking-setup__step-title">Complete</h2>
        </div>

        {#if currentStep === 'complete'}
          <div class="tracking-setup__step-content">
            <SectionNotice style="filled" semantic="success">
              <p>
                GTM has been configured successfully! Your investment funnel
                events are now being tracked.
              </p>
            </SectionNotice>

            <div class="tracking-setup__summary">
              <h3>Configuration Summary</h3>
              <dl class="tracking-setup__summary-list">
                <dt>GTM Container</dt>
                <dd>
                  {$trackingSetupStore.trackingSetup?.gtm_container_public_id ||
                    'N/A'}
                </dd>
                <dt>GA4 Measurement ID</dt>
                <dd>
                  {$trackingSetupStore.trackingSetup?.ga4_measurement_id ||
                    'N/A'}
                </dd>
                <dt>Workspace ID</dt>
                <dd>
                  {$trackingSetupStore.trackingSetup?.gtm_workspace_id || 'N/A'}
                </dd>
              </dl>
            </div>

            <div class="tracking-setup__actions">
              <Button style="filled" type="button" on:click={openGtmWorkspace}>
                Open GTM Workspace
              </Button>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <ToastNotification
    wrapperClass="fixed bottom-0 left-1/2 -translate-x-1/2 z-[9999] w-full max-w-[--toast-slots-toast-max-width]"
  />
</CatalystApp>

<style lang="scss">
  .tracking-setup {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;

    &__header {
      margin-bottom: 2rem;
    }

    &__title {
      font-size: 1.75rem;
      font-weight: 600;
      color: #101828;
      margin-bottom: 0.5rem;
    }

    &__description {
      font-size: 1rem;
      color: #667085;
      line-height: 1.5;
    }

    &__steps {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    &__step {
      border: 1px solid #eaecf0;
      border-radius: 0.75rem;
      overflow: hidden;
      background: #fff;

      &--active {
        border-color: #7f56d9;
        box-shadow: 0 0 0 3px rgba(127, 86, 217, 0.1);
      }

      &--completed {
        border-color: #12b76a;
      }

      &--disabled {
        opacity: 0.6;
      }
    }

    &__step-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.5rem;
      background: #f9fafb;
      border-bottom: 1px solid #eaecf0;
    }

    &__step-number {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      background: #eaecf0;
      color: #667085;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;

      &--completed {
        background: #12b76a;
        color: #fff;
      }
    }

    &__step-title {
      font-size: 1rem;
      font-weight: 600;
      color: #101828;
      margin: 0;
    }

    &__step-content {
      padding: 1.5rem;
    }

    &__step-description {
      color: #667085;
      margin-bottom: 1rem;
      line-height: 1.5;
    }

    &__form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    &__field {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    &__label {
      font-weight: 500;
      color: #344054;
      font-size: 0.875rem;
    }

    &__select {
      padding: 0.625rem 0.875rem;
      border: 1px solid #d0d5dd;
      border-radius: 0.5rem;
      font-size: 1rem;
      color: #101828;
      background: #fff;

      &:focus {
        outline: none;
        border-color: #7f56d9;
        box-shadow: 0 0 0 3px rgba(127, 86, 217, 0.1);
      }
    }

    &__checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: #344054;
      cursor: pointer;

      input {
        width: 1rem;
        height: 1rem;
      }
    }

    &__actions {
      margin-top: 1rem;
    }

    &__summary {
      margin-top: 1.5rem;

      h3 {
        font-size: 1rem;
        font-weight: 600;
        color: #101828;
        margin-bottom: 1rem;
      }
    }

    &__summary-list {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.5rem 1rem;

      dt {
        font-weight: 500;
        color: #667085;
      }

      dd {
        color: #101828;
        margin: 0;
      }
    }

    &__providers {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-top: 1rem;
    }

    &__provider {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem;
      border: 1px solid #eaecf0;
      border-radius: 0.5rem;
      background: #f9fafb;
    }

    &__provider-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    &__provider-name {
      font-weight: 600;
      color: #101828;
    }

    &__provider-desc {
      font-size: 0.875rem;
      color: #667085;
    }

    &__provider-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 1rem;
      font-size: 0.75rem;
      font-weight: 500;

      &--connected {
        background: #ecfdf3;
        color: #027a48;
      }
    }
  }
</style>
