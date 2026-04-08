<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {ReadonlyCopyInput} from '.';

  export const meta = {
    title: 'Molecules/ReadonlyCopyInput',
    component: ReadonlyCopyInput,
  };
</script>

<Template let:args>
  <div class="flex flex-col gap-8 max-w-md">
    <ReadonlyCopyInput
      id="referral-url-1"
      value="https://example.com/referral?ref=abc123"
      name="referral-url"
      {...args}
    />
    <ReadonlyCopyInput
      id="referral-url-2"
      value="l_content=ref-76c8f060"
      name="referral-url"
      {...args}
    />
    <ReadonlyCopyInput
      id="referral-url-3"
      value="A very long referral URL that should demonstrate text overflow behavior in the readonly input field"
      name="referral-url"
      {...args}
    />
    <ReadonlyCopyInput
      id="referral-url-4"
      value="short"
      name="referral-url"
      {...args}
    />
  </div>
</Template>

<Story name="Default" args={{}} />
<Story name="Size 40dp" args={{size: '40dp'}} />
<Story name="Size 56dp" args={{size: '56dp'}} />
<Story name="Filled Style" args={{size: '56dp', style: 'filled'}} />
