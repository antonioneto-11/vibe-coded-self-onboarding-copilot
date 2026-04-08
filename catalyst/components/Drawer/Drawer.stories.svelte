<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Drawer} from '.';

  export const meta = {
    title: 'Molecules/Drawer',
    component: Drawer,
  };
</script>

<script>
  import {Button} from 'Catalyst/components/Button';
  let hidden = false;
  let outsideClose = false;
  let placement = 'bottom';
  let backdrop = true;

  const openDrawer = ({pl = 'bottom', bf = true, oc = false} = {}) => {
    placement = pl;
    backdrop = bf;
    outsideClose = oc;
    hidden = false;
  };

  $: if (hidden) {
    outsideClose = false;
  }
</script>

<Template>
  <div
    style="height: 60dvh; display: flex; flex-direction: column; gap: 0.5rem;"
  >
    <Button label="Open Default Drawer" on:click={() => openDrawer()} />
    <Button
      label="Open Default Drawer Without Backdrop"
      on:click={() => openDrawer({bf: false})}
    />
    <Button
      label="Open Default Drawer with Outside Close"
      on:click={() => openDrawer({oc: true})}
    />
    <Button
      label="Open Bottom Full-Width Drawer"
      on:click={() => openDrawer({pl: 'bottom-full'})}
    />
    <Button
      label="Open Right Drawer"
      on:click={() => openDrawer({pl: 'right'})}
    />
    <Button
      label="Open Right Drawer Without Backdrop"
      on:click={() => openDrawer({pl: 'right', bf: false})}
    />
    <Drawer bind:hidden {placement} {backdrop} {outsideClose}>
      <div slot="header">Header</div>
      <div class="p-6">Olá, mundo!</div>
    </Drawer>
  </div>
</Template>

<Story name="Overview" />
