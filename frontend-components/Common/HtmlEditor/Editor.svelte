<script lang="ts">
  import {onMount, createEventDispatcher} from 'svelte';
  import BeefreeSDK from '@beefree.io/sdk';
  import type {
    IBeeConfig,
    BeePluginError,
    IEntityContentJson,
    IToken,
    BeeContentDialogs,
    BeeContentDialogsFixed,
    AddOn,
  } from '@beefree.io/sdk/types';
  import {getAccessToken} from 'Utility/htmlEditor/editor';
  import type {BeefreeAuthResponse} from 'Utility/htmlEditor/editor';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {alerts} from 'Store/globalStore';
  import {specialLinks} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {
    contentDialogsStore,
    mergeContentsStore,
    mergeTagsStore,
    isEmptyContent,
    contentDefaultsStore,
  } from 'Types/beefreeConfigStore';
  import {CustomAddOnId} from 'Types/Editor/addOns';
  import {getBlockPreviewTemplate} from 'Utility/htmlEditor/addOns';

  export let name: string = 'bee-editor';
  export let userId: number;
  export let uid: string;
  export let content: object | IEntityContentJson | string = {};
  export let updateValidation: Function = () => {};
  export let isEmpty: boolean = true;
  export let compact: boolean = false;
  export let stretch: boolean = false;
  export let previewMode: boolean = false;
  export let editorType: EditorTypes;
  export let addOns: AddOn[] = [];

  let beeConfig: IBeeConfig = null;
  const beeContainerIdentifier: string = uid;
  let beeEditor: BeefreeSDK;
  let emptyTemplate: boolean;
  let emptyImages: boolean;
  let accessToken: BeefreeAuthResponse;
  let isLoaded: boolean = false;
  let actualBeePreviewState: boolean = false;
  const customCss = `${window.location.origin}/beefree/stylesheet.css`;

  const dispatchEvent = createEventDispatcher();

  $: {
    if (previewMode && isLoaded && !actualBeePreviewState) {
      beeEditor.preview();
    }
  }

  export const saveTemplate = () => {
    beeEditor.save();
  };

  export const loadTemplate = jsonFile => {
    beeEditor.start(beeConfig, jsonFile);
    onHandleChange(JSON.stringify(jsonFile));
  };

  const templateModules = () => {
    const entityContent = content as unknown as string;
    const parsedContent = JSON.parse(entityContent);

    if (!parsedContent.page) {
      return [];
    }

    return parsedContent.page.rows[0].columns[0].modules;
  };

  const checkEmptyTemplate = (): void => {
    emptyTemplate = templateModules().length === 0;
  };

  const checkEmptyImages = (): void => {
    const emptyImageModules = templateModules().filter(module => {
      return (
        module.type === 'mailup-bee-newsletter-modules-image' &&
        module.descriptor.image.src === ''
      );
    });

    emptyImages = templateModules().length === emptyImageModules.length;
  };

  const onHandleChange = (jsonFile): void => {
    content = jsonFile;
    // Run checks
    checkEmptyTemplate();
    checkEmptyImages();
    dispatchEvent('onChange', {jsonFile: jsonFile});
    isEmpty = emptyTemplate || (!emptyTemplate && emptyImages);
    updateValidation();
  };

  // Executed when beeEditor.save() is fired
  const onHandleSaveTemplate = async (jsonFile, htmlFile) => {
    dispatchEvent('savetemplate', {
      jsonFile: jsonFile,
      htmlFile: htmlFile,
    });
  };

  const onHandleError = (errorMessage: BeePluginError): void => {
    alerts.add('danger', 'Something went wrong' + errorMessage.message);
  };

  const handleTogglePreview = (state: boolean): void => {
    if (!state) {
      dispatchEvent('exitPreviewMode');
    }

    actualBeePreviewState = state;
    previewMode = state;
  };

  const handleLoaded = (): void => {
    isLoaded = true;
    checkEmptyTemplate();
    checkEmptyImages();
    isEmpty = emptyTemplate || (!emptyTemplate && emptyImages);
    dispatchEvent('loaded');
    beeEditor.toggleMergeTagsPreview();
  };

  $: {
    beeConfig = {
      container: beeContainerIdentifier,
      specialLinks: $specialLinks,
      trackChanges: true,
      customCss: customCss,
      onSave: onHandleSaveTemplate,
      onChange: onHandleChange,
      onError: onHandleError,
      onTogglePreview: handleTogglePreview,
      onLoad: handleLoaded,
      mergeTags: $mergeTagsStore,
      mergeContents: $mergeContentsStore,
      contentDefaults: $contentDefaultsStore,
      addOns: addOns,
      // expects BeeContentDialogs type but we are using BeeContentDialogsFixed
      contentDialog:
        $contentDialogsStore as BeeContentDialogsFixed as BeeContentDialogs,
    };
  }

  const loadConfiguration = () => {
    if (editorType === EditorTypes.EMAIL) {
      contentDialogsStore.set({
        addOn: {
          label: 'Custom AddOn',
          handler: async (resolve, reject, args) => {
            if (args.contentDialogId === CustomAddOnId.COMPANY_LOGO) {
              return resolve({
                type: 'html',
                value: {
                  html: getBlockPreviewTemplate({
                    header: 'Company logo',
                    body: 'This is where your company logo will show up.',
                    icon: 'companyLogo',
                    slug: 'companyLogo',
                  }),
                },
              });
            }

            reject();
          },
        },
      });
    }
  };

  const initializeEditor = async (): Promise<void> => {
    accessToken = await getAccessToken(userId, uid, editorType);
    beeEditor = new BeefreeSDK(accessToken as IToken);
  };

  onMount(async () => {
    try {
      dispatchEvent('start');
      loadConfiguration();
      await initializeEditor();
      beeEditor.start(beeConfig, content as IEntityContentJson | object);
    } catch (error) {
      alerts.add('danger', 'Failed to initialize editor');
    }
  });

  $: isEmptyContent.set(isEmpty);
</script>

<div data-testId="email-editor-wrapper" class:wrapper-stretch={stretch}>
  <div
    id={beeContainerIdentifier}
    class="bee-plugin-container"
    class:compact
    class:stretch
    data-testId="bee-editor-{name}"
  />
</div>

<style lang="scss">
  .bee-plugin-container {
    height: 100vh;

    &.compact {
      height: 70vh;
    }

    &.stretch {
      height: 100%;
    }
  }

  .wrapper-stretch {
    flex: auto;
  }
</style>
