<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {
    getInvitationLink,
    type InvitationLinkResponse,
  } from 'Utility/deals/investors/api';
  import {alertStore} from 'Store/LocalAlertStore';
  import {setQuery} from 'Utility/query';

  export let dealId: number;

  const invitationLinkQuery = setQuery<InvitationLinkResponse>(
    ['invitationLink', dealId],
    () => getInvitationLink(dealId)
  );

  $: invitationUrl = $invitationLinkQuery.data?.invitation_url || '';
  $: isLoading = $invitationLinkQuery.isLoading;
  $: if ($invitationLinkQuery.isError) {
    alertStore.setError(
      $invitationLinkQuery.error instanceof Error
        ? $invitationLinkQuery.error
        : new Error('Failed to load invitation link.')
    );
  }

  const handleCopyLink = async () => {
    if (!invitationUrl) return;

    try {
      await navigator.clipboard.writeText(invitationUrl);
      alertStore.setAlert({
        type: 'success',
        message: 'Invitation link copied to clipboard.',
      });
    } catch (err) {
      console.error(err);
      alertStore.setError(new Error('Failed to copy link to clipboard.'));
    }
  };
</script>

<Button
  label="Copy link"
  style="text"
  leadingIcon="link"
  disabled={isLoading || !invitationUrl}
  on:click={handleCopyLink}
  data-testid="copy-invitation-link-button"
/>
