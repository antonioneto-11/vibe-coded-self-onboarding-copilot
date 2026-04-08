<script lang="ts">
  import {IconButton} from 'Catalyst/components/IconButton';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import FileIcon from 'Components/Common/icons/FileIcon.svelte';
  import type {Attachment506c} from 'Utility/investorFlow/entity';
  import {humanizeFileSizeWithUnits} from 'Utility/humanizeFileSize';

  export let attachment: Attachment506c;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };
</script>

<div
  class="!mt-2 flex items-center gap-3 !p-4 border !border-[var(--palettes-neutral-100,_#EAECF0)] !rounded-lg"
>
  <div class="p-2.5 rounded-full bg-[var(--palettes-neutral-50,_#F2F4F7)]">
    <FileIcon />
  </div>
  <div class="w-full text-sm font-medium">
    <div class="text-[var(--palettes-slate-blue-725,_#2F415E)]">
      {attachment.file_name}
    </div>
    <div class="text-[var(--palettes-slate-blue-325,_#98A2B3)]">
      {humanizeFileSizeWithUnits(attachment.file_size)} ∙ {formatDate(
        attachment.created_at
      )}
    </div>
  </div>
  <a download href={attachment.url} target="_blank">
    <IconButton icon="download" size="sm" />
    <Tooltip label="Download" placement="top" />
  </a>
</div>
