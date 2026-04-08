<script lang="ts">
  import isMobile from 'is-mobile';
  import {onMount} from 'svelte';
  import {writable} from 'svelte/store';

  import type {Writable} from 'svelte/store';
  import type {Entity} from 'Store/investorProfile/entityStore';

  import {
    entity,
    unsupportedProfileId,
    invalidProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import {
    updateSmsMarketingConsent,
    collectSmsMarketingConsent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';

  import FormV2 from 'Components/ibex/checkouts/sections/ContactInformation/FormV2.svelte';
  import Separator from 'Components/Common/Separator.svelte';

  export let onFinish: () => void;

  let store: Writable<Entity> = writable($entity);

  const callback = async (): Promise<boolean> => {
    entity.set({...$entity, ...$store});

    const isCompleted = await entity.createProfileAndUpdateStore();

    if ($collectSmsMarketingConsent) {
      await updateSmsMarketingConsent();
    }

    const moveToNextStep =
      isCompleted && !$unsupportedProfileId && !$invalidProfileId;
    if (moveToNextStep) {
      onFinish();
    }
    return moveToNextStep;
  };

  onMount(() => {
    store.set($entity);
  });

  $: showMobileStyles = isMobile();
</script>

<div data-testid="individual-profile-form-container" class="mt-4">
  <Separator />
  <div class={showMobileStyles ? 'mt-8' : 'mt-4'}>
    <FormV2
      formId="individual-profile-form"
      submitButtonLabel="Continue"
      bind:store
      {callback}
      collectSmsMarketingConsent={$collectSmsMarketingConsent}
    />
  </div>
</div>
