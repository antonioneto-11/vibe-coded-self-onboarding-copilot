<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Badge} from '.';

  export const meta = {
    title: 'Molecules/Badge',
    component: Badge,
  };
</script>

<script lang="ts">
  const handleClose = () => {
    alert('!');
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <Badge label="Label" semantic="brand" />
      <Badge label="Label" semantic="error" />
      <Badge label="Label" semantic="info" />
      <Badge label="Label" semantic="neutral" />
      <Badge label="Label" semantic="success" />
      <Badge label="Label" semantic="warning" />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" leadingIcon semantic="brand" />
      <Badge label="Label" leadingIcon semantic="error" />
      <Badge label="Label" leadingIcon semantic="info" />
      <Badge label="Label" leadingIcon semantic="neutral" />
      <Badge label="Label" leadingIcon semantic="success" />
      <Badge label="Label" leadingIcon semantic="warning" />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="brand" />
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="error" />
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="info" />
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="neutral" />
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="success" />
      <Badge label="Label" leadingEmojiGlyph="&#128064;" semantic="warning" />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" semantic="brand" onClose={handleClose} />
      <Badge label="Label" semantic="error" onClose={handleClose} />
      <Badge label="Label" semantic="info" onClose={handleClose} />
      <Badge label="Label" semantic="neutral" onClose={handleClose} />
      <Badge label="Label" semantic="success" onClose={handleClose} />
      <Badge label="Label" semantic="warning" onClose={handleClose} />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" leadingIcon semantic="brand" onClose={handleClose} />
      <Badge label="Label" leadingIcon semantic="error" onClose={handleClose} />
      <Badge label="Label" leadingIcon semantic="info" onClose={handleClose} />
      <Badge
        label="Label"
        leadingIcon
        semantic="neutral"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingIcon
        semantic="success"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingIcon
        semantic="warning"
        onClose={handleClose}
      />
    </div>
    <div class="flex items-center space-x-4">
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="brand"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="error"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="info"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="neutral"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="success"
        onClose={handleClose}
      />
      <Badge
        label="Label"
        leadingEmojiGlyph="&#128064;"
        semantic="warning"
        onClose={handleClose}
      />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" semantic="brand" size="xs" />
      <Badge label="Label" semantic="error" size="xs" />
      <Badge label="Label" semantic="info" size="xs" />
      <Badge label="Label" semantic="neutral" size="xs" />
      <Badge label="Label" semantic="success" size="xs" />
      <Badge label="Label" semantic="warning" size="xs" />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" leadingIcon semantic="brand" size="xs" />
      <Badge label="Label" leadingIcon semantic="error" size="xs" />
      <Badge label="Label" leadingIcon semantic="info" size="xs" />
      <Badge label="Label" leadingIcon semantic="neutral" size="xs" />
      <Badge label="Label" leadingIcon semantic="success" size="xs" />
      <Badge label="Label" leadingIcon semantic="warning" size="xs" />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Label" semantic="brand" onClose={handleClose} size="xs" />
      <Badge label="Label" semantic="error" onClose={handleClose} size="xs" />
      <Badge label="Label" semantic="info" onClose={handleClose} size="xs" />
      <Badge label="Label" semantic="neutral" onClose={handleClose} size="xs" />
      <Badge label="Label" semantic="success" onClose={handleClose} size="xs" />
      <Badge label="Label" semantic="warning" onClose={handleClose} size="xs" />
    </div>
    <div class="flex flex-wrap items-center space-x-4">
      <Badge
        label="XS Brand"
        leadingIcon
        semantic="brand"
        onClose={handleClose}
        size="xs"
      />
      <Badge
        label="SM Error"
        leadingIcon
        semantic="error"
        onClose={handleClose}
        size="sm"
      />
      <Badge
        label="MD Info"
        leadingIcon
        semantic="info"
        onClose={handleClose}
        size="md"
      />
      <Badge
        label="LG Warning"
        leadingIcon
        semantic="warning"
        onClose={handleClose}
        size="lg"
      />
    </div>
    <div class="flex flex-wrap items-center space-x-4">
      <Badge
        label="20dp Brand"
        leadingIcon
        semantic="brand"
        onClose={handleClose}
        size="20dp"
      />
      <Badge
        label="24dp Error"
        leadingIcon
        semantic="error"
        onClose={handleClose}
        size="24dp"
      />
      <Badge
        label="32dp Info"
        leadingIcon
        semantic="info"
        onClose={handleClose}
        size="32dp"
      />
      <Badge
        label="40dp Warning"
        leadingIcon
        semantic="warning"
        onClose={handleClose}
        size="40dp"
      />
    </div>
    <div class="flex items-center space-x-4">
      <Badge
        label="20dp Brand"
        leadingEmojiGlyph="&#128064;"
        semantic="brand"
        onClose={handleClose}
        size="20dp"
      />
      <Badge
        label="24dp Error"
        leadingEmojiGlyph="&#128064;"
        semantic="error"
        onClose={handleClose}
        size="24dp"
      />
      <Badge
        label="32dp Info"
        leadingEmojiGlyph="&#128064;"
        semantic="info"
        onClose={handleClose}
        size="32dp"
      />
      <Badge
        label="40dp Warning"
        leadingEmojiGlyph="&#128064;"
        semantic="warning"
        onClose={handleClose}
        size="40dp"
      />
    </div>
    <div class="flex items-center space-x-4">
      <Badge label="Ping Brand" semantic="brand" ping />
      <Badge label="Ping Error" semantic="error" ping />
      <Badge label="Ping Info" semantic="info" ping />
      <Badge label="Ping Neutral" semantic="neutral" ping />
      <Badge label="Ping Success" semantic="success" ping />
      <Badge label="Ping Warning" semantic="warning" ping />
    </div>
  </div>
</Template>

<Story name="Overview" />
