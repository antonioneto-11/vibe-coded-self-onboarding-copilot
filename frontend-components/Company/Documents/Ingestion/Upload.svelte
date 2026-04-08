<script lang="ts">
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import Textarea from 'Components/Common/Form/TextArea.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import type {CompanyDealObject} from 'Store/engage/issuer/CompanyIngestionsStore';

  export let deals: [CompanyDealObject] = [
    {
      value: '',
      label: '',
    },
  ];
</script>

<div class="form-group" data-testid="multi_page_pdf">
  <FileInput
    name="multi_page_pdf"
    label="File"
    required
    accept="application/pdf"
  />
</div>
<div class="form-group" data-testid="deal_id">
  <Select
    defaultFirst
    name="deal_id"
    label="Select Deal"
    items={deals}
    labelField="label"
    valueField="value"
    required
  />
</div>
<div class="form-group" data-testid="comment">
  <Textarea name="comment" label="Comment" />
</div>
