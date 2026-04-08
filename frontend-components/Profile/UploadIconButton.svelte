<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {getElementById} from 'Utility/document';

  const handleUpload = () => {
    const fileField = getElementById('profile-image-upload');
    fileField.click();
  };
</script>

<CatalystApp style="position: absolute; bottom: 0; right: 0;">
  <IconButton
    icon="upload"
    size="sm"
    style="tonal"
    id="profile-image-update"
    data-testid="profile-image-update"
    on:click={handleUpload}
  />
</CatalystApp>
