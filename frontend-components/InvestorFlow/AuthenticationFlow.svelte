<script lang="ts">
  import {onMount} from 'svelte';
  import {
    accessLink,
    EmbeddedFlowState,
    viewState,
    storedInvestorId,
  } from 'Store/InvestorFlowStore';
  import {verifyOtpByTokenEmbedded} from 'Utility/session/tokenVerification';
  import {campaignId, reservationId} from 'Store/ttwStore';
  import {reservationNextStep} from 'Utility/ttw/reservationUtility';
  import InvestorJwtToken from 'Utility/session/investorJwtToken';
  import authManager from 'Utility/authManager';
  import OtpSignIn from 'Components/session/OtpSignIn.svelte';
  import {loading} from 'Store/loadingStore';
  import {alertStore} from 'Store/LocalAlertStore';

  const handleTokenGenerated = async e => {
    await bindAccessTokenAndProceed(e.detail);
  };

  const proceed = () => {
    if (reservationContext) {
      return reservationNextStep();
    }
    return viewState.set(EmbeddedFlowState.EMBEDDED_CHECKOUT_FLOW);
  };

  const bindAccessTokenAndProceed = accessToken => {
    authManager.bindAccessToken(accessToken);
    proceed();
  };

  const issueAccessTokenForGuest = async () => {
    try {
      if (!authManager.isAccessTokenActive()) {
        if (!userDetails.guest) return;
        const {data} = await verifyOtpByTokenEmbedded(userDetails.token);
        if (!data?.success) return;
        bindAccessTokenAndProceed(data.result);
      } else {
        proceed();
      }
    } catch (error) {
      alertStore.setAlert({
        type: 'danger',
        message: error.message,
      });
    }
  };

  onMount(async () => {
    loading.set(true);
    await issueAccessTokenForGuest();
    loading.set(false);
  });

  $: reservationContext = $campaignId && $reservationId;
  $: userDetails = new InvestorJwtToken(new URL($accessLink)).getUserDetails();
  $: storedInvestorId.set(userDetails.investor_id);
</script>

<svelte:window on:tokenGenerated={e => handleTokenGenerated(e)} />

{#if !userDetails.guest || !reservationContext}
  <OtpSignIn {userDetails} isEmbeddedCheckout={true} />
{/if}
