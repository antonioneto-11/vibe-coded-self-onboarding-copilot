<script lang="ts">
  import Page from './Page.svelte';

  export let document_id: number;
  export let file_name: string;
  export let visitor_name: string;
  export let href: string;
</script>

<Page {document_id} {file_name}>
  <p>
    PDF document will be displayed in the subscription agreement upon {visitor_name}
    signature. Click <a {href} target="_blank">here</a>
    to preview the full agreement
  </p>
</Page>
