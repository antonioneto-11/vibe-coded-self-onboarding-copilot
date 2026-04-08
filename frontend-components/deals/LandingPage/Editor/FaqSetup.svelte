<script lang="ts">
  import type {IAddOnResponseHTMLFixed} from '@beefree.io/sdk/types';
  import {Button} from 'Catalyst/components/Button';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import type {ContentResolve, OpenDialog} from 'Types/Editor/addOns';
  import css from './Faq.css?raw';

  let open = false;
  let question: string;
  let answer: string;
  let editorResolve: ContentResolve = undefined;
  let editorReject = () => {};

  export const openFaqDialog: OpenDialog = (
    resolve: ContentResolve,
    reject: () => void,
    args: IAddOnResponseHTMLFixed
  ) => {
    [editorResolve, editorReject] = [resolve, reject];
    question = args.value.customFields?.faqQuestion || '';
    answer = args.value.customFields?.faqAnswer || '';
    open = true;
  };

  const addFaq = () => {
    editorResolve({
      type: 'html',
      value: {
        html: `<${'style'}>
          ${css}
        <${'/'}style>
        <div class='faq'>
          <details>
            <summary>${question}</summary>
            <p>${answer}</p>
          </details>
        </div>`,
        customFields: {
          faqQuestion: question,
          faqAnswer: answer,
        },
      },
    });
  };

  const handleClose = () => {
    editorReject();
  };

  $: disabled = !question || !answer;
</script>

<Modal
  data-testid="faq-setup-modal"
  title="Save FAQ question and answer"
  bind:open
  on:close={handleClose}
>
  <svelte:fragment slot="body">
    <TextInput
      class="m-3.5"
      id="faq-question"
      label="Question"
      bind:value={question}
    />
    <TextInput
      class="m-3.5"
      id="faq-answer"
      label="Answer"
      bind:value={answer}
    />
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={() => (open = false)} />
    <Button
      label="Save"
      on:click={() => {
        open = false;
        addFaq();
      }}
      {disabled}
    />
  </svelte:fragment>
</Modal>
