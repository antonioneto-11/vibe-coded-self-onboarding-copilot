<script lang="ts">
  import {errors} from 'Store/investorProfile/errorsStore';

  $: apiErrorsArray = [].concat.apply([], Object.values($errors));
  $: apiErrors = apiErrorsArray.join('\n');

  $: messageError = typeof $errors === 'string' ? $errors : apiErrors;
</script>

{#if apiErrorsArray.length}
  <div class="alert alert-danger">{messageError}</div>
{/if}
