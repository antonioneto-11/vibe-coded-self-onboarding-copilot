<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Avatar} from '.';

  export const meta = {
    title: 'Molecules/Avatar',
    component: Avatar,
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <Avatar alt="A11y." size="xs" />
      <Avatar alt="A11y." size="sm" />
      <Avatar alt="A11y." size="md" />
      <Avatar alt="A11y." size="lg" />
      <Avatar alt="A11y." size="xl" />
    </div>
    <div class="flex items-center space-x-4">
      <Avatar alt="A11y." rounded size="xs" />
      <Avatar alt="A11y." rounded size="sm" />
      <Avatar alt="A11y." rounded size="md" />
      <Avatar alt="A11y." rounded size="lg" />
      <Avatar alt="A11y." rounded size="xl" />
    </div>
    <div class="flex items-center space-x-4">
      <Avatar alt="A11y." size="xs" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." size="sm" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." size="md" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." size="lg" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." size="xl" src="https://i.pravatar.cc/300" />
    </div>
    <div class="flex items-center space-x-4">
      <Avatar alt="A11y." rounded size="xs" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." rounded size="sm" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." rounded size="md" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." rounded size="lg" src="https://i.pravatar.cc/300" />
      <Avatar alt="A11y." rounded size="xl" src="https://i.pravatar.cc/300" />
    </div>
  </div>
</Template>

<Story name="Overview" />
