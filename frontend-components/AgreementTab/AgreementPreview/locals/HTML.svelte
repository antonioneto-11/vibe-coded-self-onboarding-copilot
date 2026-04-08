<script lang="ts">
  import Page from './Page.svelte';

  export let document_id: number;
  export let file_name: string;
  export let html_content: string;

  const removeStyleTags = (htmlContent: string) => {
    const doc = new DOMParser().parseFromString(htmlContent, 'text/html');
    const styleTags = doc.querySelectorAll('style');

    styleTags.forEach(tag => {
      return tag.remove();
    });

    return doc.body.innerHTML;
  };

  const safe_html_content = removeStyleTags(html_content);
</script>

<Page {document_id} {file_name}>
  {@html safe_html_content}
</Page>
