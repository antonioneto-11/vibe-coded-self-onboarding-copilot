<script lang="ts">
  import type {SvelteComponent} from 'svelte';

  import type {
    BeePluginContentDialogArgs,
    IAddOnResponseHTMLFixed,
    AddOn,
  } from '@beefree.io/sdk/types';
  import {CustomAddOnId} from 'Types/Editor/addOns';
  import type {OpenDialog} from 'Types/Editor/addOns';

  import Editor from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import CommentsSetup from 'Components/deals/LandingPage/Editor/CommentsSetup.svelte';
  import FaqSetup from 'Components/deals/LandingPage/Editor/FaqSetup.svelte';
  import LinksSetup from 'Components/deals/LandingPage/Editor/LinksSetup.svelte';
  import {
    contentDialogsStore,
    mergeContentsStore,
    mergeTagsStore,
    PageableType,
  } from 'Types/beefreeConfigStore';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import ThermometerBrandColorSetup from 'Components/deals/LandingPage/Editor/ThermometerBrandColorSetup.svelte';
  import ProgressTextBrandColorSetup from 'Components/deals/LandingPage/Editor/ProgressTextBrandColorSetup.svelte';
  import LeadCaptureSetup from 'Components/deals/LandingPage/Editor/LeadCaptureSetup.svelte';
  import EmbeddableCheckoutColorSetup from 'Components/deals/LandingPage/Editor/EmbeddableCheckoutColorSetup.svelte';

  export let id: number;
  export let loadContent: () => Promise<string>;
  export let content: string;
  export let initialContent: string;
  export let dealmakerEmbeddableTargetId: string;
  export let editor: SvelteComponent = null;
  export let disableFormCLinkAddon = false;

  let openCommentsDialog: OpenDialog;
  let openFaqDialog: OpenDialog;
  let openLinksDialog: OpenDialog;
  let openBrandColorDialog: OpenDialog;
  let openProgressTextBrandColorDialog: OpenDialog;
  let openLeadCaptureDialog: OpenDialog;
  let openEmbeddableCheckoutColorDialog: OpenDialog;

  let addOns: AddOn[] = [];

  if (disableFormCLinkAddon) {
    addOns = [
      ...addOns,
      {
        id: CustomAddOnId.FORM_C_LINK,
        enabled: false,
      },
    ];
  }

  const fetchContent = async (): Promise<void> => {
    content = await loadContent();

    // Set initial content allows us to check if the content has been modified
    initialContent = content;

    await Promise.all([
      mergeTagsStore.load(PageableType.INVITATION),
      mergeContentsStore.load(PageableType.INVITATION),
    ]);

    contentDialogsStore.set({
      addOn: {
        label: 'Custom AddOn',
        handler: async (resolve, reject, args) => {
          if (args.contentDialogId === CustomAddOnId.EMBEDDABLE) {
            return openEmbeddableCheckoutColorDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (args.contentDialogId === CustomAddOnId.COMMENTS) {
            return openCommentsDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (
            args.contentDialogId === CustomAddOnId.FORM_C_LINK ||
            args.contentDialogId === CustomAddOnId.OFFERING_CIRCULAR_LINK
          ) {
            return openLinksDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (args.contentDialogId === CustomAddOnId.FAQ) {
            return openFaqDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (args.contentDialogId === CustomAddOnId.INVEST_NOW) {
            return resolve({
              type: 'button',
              value: {
                label: 'Invest Now',
                href: `#${dealmakerEmbeddableTargetId}`,
              },
            });
          }

          if (args.contentDialogId === CustomAddOnId.PROGRESS_TEXT) {
            return openProgressTextBrandColorDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (args.contentDialogId === CustomAddOnId.THERMOMETER) {
            return openBrandColorDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          if (args.contentDialogId === CustomAddOnId.LEAD_CAPTURE) {
            return openLeadCaptureDialog(
              resolve,
              reject,
              args as BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
            );
          }

          reject();
        },
      },
    });
  };
</script>

{#await fetchContent()}
  <Spinner />
{:then}
  <Editor
    bind:editor
    emailEditorUid={`template-${id}`}
    formId={`${id}-form`}
    bind:content
    showSubjectLine={false}
    editorType={EditorTypes.PAGE}
    {addOns}
    on:savetemplate
  />
{/await}

<CommentsSetup bind:openCommentsDialog />
<FaqSetup bind:openFaqDialog />
<LinksSetup bind:openLinksDialog />
<ThermometerBrandColorSetup bind:openBrandColorDialog />
<ProgressTextBrandColorSetup bind:openProgressTextBrandColorDialog />
<LeadCaptureSetup bind:openLeadCaptureDialog />
<EmbeddableCheckoutColorSetup
  bind:openEmbeddableCheckoutColorDialog
  {dealmakerEmbeddableTargetId}
/>
