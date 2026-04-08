<svelte:options
  customElement={{
    tag: null,
    props: {
      dealId: {reflect: true, type: 'String', attribute: 'deal-id'},
      brandColor: {reflect: true, type: 'String', attribute: 'brand-color'},
      backgroundColor: {
        reflect: true,
        type: 'String',
        attribute: 'background-color',
      },
      emailService: {
        reflect: true,
        type: 'String',
        attribute: 'email-service',
      },
      publicKey: {
        reflect: true,
        type: 'String',
        attribute: 'public-key',
      },
      listId: {
        reflect: true,
        type: 'String',
        attribute: 'list-id',
      },
    },
  }}
/>

<script lang="ts">
  import ApplicationLoader from 'Components/WebComponent/ApplicationLoader.svelte';
  import LeadCaptureFrom from './LeadCaptureFrom.svelte';
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import {InputFieldOption} from 'Types/leadCapture/leadCaptureTypes';
  import type {EmailService} from './utils/postLead';
  import type {CssColor, Background} from 'Catalyst/utility/theme';

  export let dealId: string;
  export let buttonText: string = 'Subscribe';
  export let nameField: InputFieldOption = InputFieldOption.Required;
  export let phoneField: InputFieldOption = InputFieldOption.Optional;
  export let brandColor: CssColor;
  export let backgroundColor: Background;
  export let emailService: EmailService;
  export let publicKey: string;
  export let listId: string;
  export let host: string = 'https://app.dealmaker.tech';
</script>

<ApplicationLoader {host}>
  <EmbeddedBase>
    <div slot="component" data-testid="lead-capture-container">
      <LeadCaptureFrom
        {dealId}
        {buttonText}
        {nameField}
        {phoneField}
        {brandColor}
        {backgroundColor}
        {emailService}
        {publicKey}
        {listId}
      />
    </div>
  </EmbeddedBase>
</ApplicationLoader>
