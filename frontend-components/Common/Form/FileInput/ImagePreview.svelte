<script lang="ts">
  export let id: string = '';
  export let src: string = '';
</script>

<div {id} data-testid="image-preview-{id}">
  <h6 class="font-weight-bold mb-3">Current Image:</h6>
  <img {src} alt="current-image-{id}" data-testid="current-image-{id}" />
</div>

<style>
  img {
    width: auto;
    max-height: 20rem;
  }
</style>
