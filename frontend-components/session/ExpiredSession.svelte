<script lang="ts">
  import {inIframe} from 'Store/iframeStore';
  import {returnToLink} from 'Utility/session/returnToLink';

  export let invitationUrl: string;

  const iframed: boolean = $inIframe && !!window.top;
  returnToLink(iframed, invitationUrl);
</script>
