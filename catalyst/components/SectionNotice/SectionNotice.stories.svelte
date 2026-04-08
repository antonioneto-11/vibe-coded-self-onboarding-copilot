<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SectionNotice} from '.';

  export const meta = {
    title: 'Molecules/Section Notice',
    component: SectionNotice,
  };
</script>

<Template>
  <div class="space-y-4">
    <SectionNotice semantic="neutral" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
    <SectionNotice semantic="info" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
    <SectionNotice semantic="error" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
    <SectionNotice semantic="warning" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
    <SectionNotice semantic="success" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
    <SectionNotice semantic="brand" title="Title">
      Please make sure that the email address you are sending the link to is
      correct and be sure to let the recipient know.
    </SectionNotice>
  </div>
</Template>

<Story name="Overview" />
