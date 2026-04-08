<script lang="ts">
  import type {SvelteComponent} from 'svelte';

  import {DealKind} from 'Types/deals/deals';

  import {getPage} from 'Utility/pageUtility';

  import ShwEditor from 'Components/Common/HtmlEditor/Editor/Shw.svelte';

  export let invitationId: number;
  export let pageId: number;
  export let content: string;
  export let initialContent: string;
  export let dealmakerEmbeddableTargetId = 'dealmakerEmbeddable';
  export let dealKind: DealKind = null;
  export let editor: SvelteComponent = null;

  const loadContent = async (): Promise<string> => {
    return (await getPage('Invitation', invitationId, pageId, 'production'))
      .draftJsonContent;
  };
</script>

<ShwEditor
  id={pageId}
  {loadContent}
  bind:content
  bind:initialContent
  bind:editor
  {dealmakerEmbeddableTargetId}
  disableFormCLinkAddon={dealKind !== DealKind.REG_CF}
  on:savetemplate
/>
