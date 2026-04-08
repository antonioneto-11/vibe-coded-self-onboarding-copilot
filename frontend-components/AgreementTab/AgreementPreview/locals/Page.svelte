<script lang="ts">
  export let document_id: number;
  export let file_name: string;
</script>

<div id={`doc-section-${document_id}`} class="-section-marker">
  {file_name}
</div>
<div class="bg-white px-4 w-100 document-preview">
  <slot />
</div>
