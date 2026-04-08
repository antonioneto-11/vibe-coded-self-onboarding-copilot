<script lang="ts">
  import {onMount} from 'svelte';
  import {referralLinkStore} from 'Store/referralsStore';
  import {Card} from 'Catalyst/components/Card';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ReadonlyCopy from 'Catalyst/components/ReadonlyCopyInput/ReadonlyCopyInput.svelte';
  import SocialMediaIcon from 'Components/Company/Common/icons/SocialMediaIcon.svelte';
  import {shareToSocial} from 'Components/Referral/socialSharing';

  export let userId: number;
  export let dealId: number;
  export let companyName: string | null = null;

  $: ({referralData, loading, error} = $referralLinkStore);

  $: referralText = companyName
    ? `Help ${companyName} grow by referring friends to this deal using your unique link below`
    : 'Refer friends to this deal using your unique link below';

  onMount(() => {
    referralLinkStore.fetchReferralLink(userId, dealId);
  });
</script>

<CatalystApp>
  {#if loading}
    <Card class="border border-gray-200 rounded-xl p-6 my-6">
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"
        />
        <p class="text-gray-600">Loading referral link...</p>
      </div>
    </Card>
  {:else if error}
    <Card class="border border-gray-200 rounded-xl p-6 my-6">
      <SectionNotice
        semantic="error"
        title="Failed to load referral link"
        message={error}
      />
    </Card>
  {:else if referralData?.referralUrl}
    <Card
      class="border border-gray-200 rounded-xl p-6 my-6"
      data-testid="referral-widget"
    >
      <div class="text-center mb-6">
        <h3 class="text-xl font-semibold mb-2 refer-a-friend-text">
          Refer a Friend
        </h3>
        <p class="text-sm refer-a-friend-text leading-relaxed">
          {referralText}
        </p>
      </div>

      <div class="mb-6">
        <div class="readonly-copy-wrapper">
          <ReadonlyCopy
            value={referralData?.referralUrl}
            id="referral-url"
            name="referral-url"
            data-testid="referral-input"
          />
        </div>
      </div>

      <div class="flex gap-3 justify-center mb-6">
        <button
          class="bg-black rounded-full text-white p-2 hover:bg-gray-800"
          on:click={() => shareToSocial('twitter', referralData.referralUrl)}
          data-testid="twitter-share"
        >
          <SocialMediaIcon icon="x" />
        </button>

        <button
          class="bg-blue-600 rounded-full text-white p-2 hover:bg-blue-700"
          on:click={() => shareToSocial('linkedin', referralData.referralUrl)}
          data-testid="linkedin-share"
        >
          <SocialMediaIcon icon="linkedin" />
        </button>

        <IconButton
          icon="mail"
          size="md"
          style="filled"
          on:click={() => shareToSocial('email', referralData.referralUrl)}
          class="bg-gray-600 hover:bg-gray-700 text-white"
          data-testid="email-share"
        />
      </div>
    </Card>
  {/if}
</CatalystApp>

<style>
  .refer-a-friend-text {
    color: var(--dm-text-primary-color, var(--palettes-neutral-800, #344054));
  }
  .readonly-copy-wrapper :global(.readonly-copy-input) {
    display: flex;
    align-items: stretch;
  }

  .readonly-copy-wrapper :global(.readonly-copy-input .form-group) {
    flex: 1;
    margin-bottom: 0;
  }

  .readonly-copy-wrapper :global(.readonly-copy-input input) {
    border-right: none;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .readonly-copy-wrapper :global(.readonly-copy-input .copy-button) {
    border-left: none;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    margin-left: -1px;
  }
</style>
