<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {Avatar} from 'Catalyst/components/Avatar';
  import {Switch} from 'Catalyst/components/Switch';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';

  let toggleOn = false;
</script>

<div class="h-full overflow-auto bg-gray-50 p-8 space-y-10">

  <div>
    <h1 class="text-2xl font-semibold text-gray-900">Component test page</h1>
    <p class="mt-1 text-sm text-gray-500">Validates that the Catalyst design system snapshot is loading correctly.</p>
  </div>

  <!-- Buttons -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Buttons</h2>
    <Card>
      <div class="p-6 flex flex-wrap gap-3 items-center">
        <Button semantic="brand"   label="Brand"   />
        <Button semantic="neutral" label="Neutral" />
        <Button semantic="ghost"   label="Ghost"   />
        <Button semantic="danger"  label="Danger"  />
        <Button semantic="brand"   label="With icon" leadingIcon="add" />
        <Button semantic="brand"   label="Trailing"  trailingIcon="arrow_forward" />
        <Button semantic="brand"   label="Disabled"  disabled />
      </div>
    </Card>
  </section>

  <!-- Badges -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Badges</h2>
    <Card>
      <div class="p-6 flex flex-wrap gap-3 items-center">
        <Badge semantic={BadgeColor.BRAND}   label="Brand"   />
        <Badge semantic={BadgeColor.SUCCESS} label="Success" />
        <Badge semantic={BadgeColor.WARNING} label="Warning" />
        <Badge semantic={BadgeColor.ERROR}   label="Error"   />
        <Badge semantic={BadgeColor.INFO}    label="Info"    />
        <Badge semantic={BadgeColor.NEUTRAL} label="Neutral" />
        <Badge semantic={BadgeColor.SUCCESS} label="With icon" leadingIcon="check_circle" />
      </div>
    </Card>
  </section>

  <!-- Icons -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Icons</h2>
    <Card>
      <div class="p-6 flex flex-wrap gap-4 items-center">
        {#each ['home', 'settings', 'person', 'check_circle', 'warning', 'error', 'add', 'close', 'search', 'arrow_forward'] as name}
          <div class="flex flex-col items-center gap-1">
            <Icon {name} size="24dp" />
            <span class="text-xs text-gray-400">{name}</span>
          </div>
        {/each}
      </div>
    </Card>
  </section>

  <!-- Inputs -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Inputs</h2>
    <Card>
      <div class="p-6 grid grid-cols-2 gap-4">
        <TextInput label="Default input" placeholder="Enter text…" />
        <TextInput label="With value"    value="Filled value" />
        <TextInput label="Disabled"      placeholder="Disabled" disabled />
        <TextInput label="Error state"   placeholder="Bad value" error="This field is required" />
      </div>
    </Card>
  </section>

  <!-- Avatars -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Avatars</h2>
    <Card>
      <div class="p-6 flex flex-wrap gap-4 items-center">
        <Avatar initials="RS" size="sm" />
        <Avatar initials="RS" size="md" />
        <Avatar initials="RS" size="lg" />
        <Avatar src="https://i.pravatar.cc/150?img=3" size="md" rounded />
      </div>
    </Card>
  </section>

  <!-- Switch -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Switch</h2>
    <Card>
      <div class="p-6 flex flex-wrap gap-6 items-center">
        <Switch checked={toggleOn} on:change={() => (toggleOn = !toggleOn)} label="Toggle me" />
        <Switch checked={true}  label="On"       />
        <Switch checked={false} label="Off"      />
        <Switch checked={false} label="Disabled" disabled />
      </div>
    </Card>
  </section>

  <!-- Section notices -->
  <section class="space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wide text-gray-400">Section notices</h2>
    <div class="space-y-3">
      <SectionNotice semantic="info"    title="Info"    description="This is an informational notice." />
      <SectionNotice semantic="success" title="Success" description="Your changes have been saved." />
      <SectionNotice semantic="warning" title="Warning" description="Please review before continuing." />
      <SectionNotice semantic="error"   title="Error"   description="Something went wrong." />
    </div>
  </section>

</div>
