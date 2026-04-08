<script lang="ts">
  import {SelectInput} from 'Catalyst/components/SelectInput';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {ReadonlyCopyInput} from 'Catalyst/components/ReadonlyCopyInput';
  import {FormControl} from 'Catalyst/components/FormControl';
  import type {Option} from 'Catalyst/components/SelectInput';
  import {uid} from 'uid';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';

  type ChannelType = 'organic_social' | 'homepage' | null;

  export let destinationSite: string;

  const channelOptions: Option[] = [
    {
      label: 'Organic Social',
      value: 'organic_social',
      description: 'For organic social media posts',
    },
    {
      label: 'Homepage / Website',
      value: 'homepage',
      description: 'For links from your homepage or website',
    },
  ];

  const platformOptions: Option[] = [
    {label: 'LinkedIn', value: 'linkedin'},
    {label: 'Facebook', value: 'facebook'},
    {label: 'Twitter', value: 'twitter'},
    {label: 'Instagram', value: 'instagram'},
    {label: 'YouTube', value: 'youtube'},
    {label: 'TikTok', value: 'tiktok'},
    {label: 'Pinterest', value: 'pinterest'},
    {label: 'Snapchat', value: 'snapchat'},
    {label: 'Reddit', value: 'reddit'},
    {label: 'Other', value: 'other'},
  ];

  let landingPageUrl = destinationSite;
  let selectedChannel: Option | null = null;
  let selectedPlatform: Option | null = null;
  let customPlatformName = '';
  let generatedUrl = '';

  const landingPageInputId = uid();
  const platformSelectId = uid();
  const customPlatformInputId = uid();
  const channelSelectId = uid();
  const generatedUrlInputId = uid();

  const generateOrganicUrl = (
    url: string,
    channelType: ChannelType,
    platform: string = ''
  ): string => {
    if (!url || !channelType) {
      return '';
    }

    let source = '';
    let medium = '';
    let campaign = '';

    switch (channelType) {
      case 'organic_social':
        if (!platform) {
          return '';
        }
        source = platform.trim().toLowerCase().replace(/\s+/g, '');
        medium = 'social';
        campaign = 'social';
        break;

      case 'homepage':
        source = 'homepage';
        medium = 'referral';
        campaign = 'homepage';
        break;

      default:
        return url;
    }

    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('utm_source', source);
      urlObj.searchParams.set('utm_medium', medium);
      urlObj.searchParams.set('utm_campaign', campaign);
      return urlObj.toString();
    } catch (e) {
      const hashIndex = url.indexOf('#');
      const baseUrl = hashIndex !== -1 ? url.substring(0, hashIndex) : url;
      const fragment = hashIndex !== -1 ? url.substring(hashIndex) : '';

      const queryIndex = baseUrl.indexOf('?');
      const urlWithoutQuery =
        queryIndex !== -1 ? baseUrl.substring(0, queryIndex) : baseUrl;
      const existingQuery =
        queryIndex !== -1 ? baseUrl.substring(queryIndex + 1) : '';

      const existingParams = new URLSearchParams(existingQuery);
      existingParams.delete('utm_source');
      existingParams.delete('utm_medium');
      existingParams.delete('utm_campaign');

      existingParams.set('utm_source', source);
      existingParams.set('utm_medium', medium);
      existingParams.set('utm_campaign', campaign);

      const newQueryString = existingParams.toString();
      const separator = newQueryString ? '?' : '';

      return `${urlWithoutQuery}${separator}${newQueryString}${fragment}`;
    }
  };

  $: platformName =
    selectedPlatform?.value === 'other'
      ? customPlatformName
      : selectedPlatform?.value || '';

  $: {
    const channelValue = selectedChannel?.value as ChannelType;
    if (landingPageUrl && channelValue) {
      if (channelValue === 'organic_social' && platformName) {
        generatedUrl = generateOrganicUrl(
          landingPageUrl,
          channelValue,
          platformName
        );
      } else if (channelValue === 'homepage') {
        generatedUrl = generateOrganicUrl(landingPageUrl, channelValue);
      } else {
        generatedUrl = '';
      }
    } else {
      generatedUrl = '';
    }
  }

  $: showPlatformInput = selectedChannel?.value === 'organic_social';
  $: showCustomPlatformInput = selectedPlatform?.value === 'other';
  $: canGenerate =
    landingPageUrl &&
    selectedChannel &&
    (selectedChannel.value === 'homepage' ||
      (selectedChannel.value === 'organic_social' && platformName));

  $: if (selectedChannel?.value !== 'organic_social') {
    selectedPlatform = null;
    customPlatformName = '';
  }

  $: if (selectedPlatform?.value !== 'other') {
    customPlatformName = '';
  }
</script>

<CatalystApp>
  <div class="utm-generator">
    <div class="utm-generator-header">
      <p class="utm-generator-title">UTM Generator</p>
      <p class="utm-generator-description">
        Generate UTM tracking links for your marketing campaigns.
      </p>
    </div>

    <div class="utm-generator-form">
      <FormControl forName="landing-page-url">
        <TextInput
          id={landingPageInputId}
          name="landing-page-url"
          label="Landing Page URL"
          placeholder="https://example.com/landing-page"
          bind:value={landingPageUrl}
        />
      </FormControl>

      <FormControl forName="channel-type">
        <SelectInput
          id={channelSelectId}
          name="channel-type"
          labelText="Channel Type"
          placeholder="Select a channel"
          options={channelOptions}
          bind:value={selectedChannel}
        />
      </FormControl>

      {#if showPlatformInput}
        <FormControl forName="platform-name">
          <SelectInput
            id={platformSelectId}
            name="platform-name"
            labelText="Platform Name"
            placeholder="Select a platform"
            options={platformOptions}
            bind:value={selectedPlatform}
          />
        </FormControl>

        {#if showCustomPlatformInput}
          <FormControl forName="custom-platform-name">
            <TextInput
              id={customPlatformInputId}
              name="custom-platform-name"
              label="Custom Platform Name"
              placeholder="Enter platform name"
              bind:value={customPlatformName}
              required
            />
          </FormControl>
        {/if}
      {/if}

      {#if canGenerate && generatedUrl}
        <FormControl forName="generated-url">
          <ReadonlyCopyInput
            id={generatedUrlInputId}
            name="generated-url"
            value={generatedUrl}
            label="Generated UTM URL"
          />
        </FormControl>
      {/if}
    </div>
  </div>
</CatalystApp>

<style lang="postcss">
  .utm-generator {
    display: flex;
    flex-direction: column;
  }

  .utm-generator-header {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 1.75rem;
  }

  .utm-generator-title {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.42857;
    margin: 0;
  }

  .utm-generator-description {
    color: #919191;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin: 0;
  }

  .utm-generator-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
</style>
