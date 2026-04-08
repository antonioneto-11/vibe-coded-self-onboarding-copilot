<script lang="ts">
  import TemplateWrapper from 'Components/Common/TemplateList/TemplateWrapper.svelte';
  import {onMount} from 'svelte';
  import {getTemplateList} from 'Utility/ttw/campaignUtility';
  import type {TemplateListResponse} from 'Types/Editor/template';

  let templateList: TemplateListResponse;

  onMount(async () => {
    templateList = await getTemplateList();
  });
</script>

<TemplateWrapper items={templateList} on:selectClick on:previewClick />
