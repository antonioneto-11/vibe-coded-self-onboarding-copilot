<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavPrimaryLevel} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Primary Level',
    component: NavPrimaryLevel,
  };
</script>

<script lang="ts">
  import {NavActionButton} from 'Catalyst/components/NavActionButton';
  import {NavBrand} from 'Catalyst/components/NavBrand';
  import {NavCompanySelector} from 'Catalyst/components/NavCompanySelector';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {Sidebar} from 'Catalyst/components/Sidebar';

  const collapse = true;
</script>

<Template>
  <div class="h-lvh flex">
    <NavPrimaryLevel {collapse}>
      <svelte:fragment slot="header">
        <NavBrand {collapse} />
        <NavActionButton {collapse} />
      </svelte:fragment>
      <Sidebar {collapse}>
        <SidebarGroup>
          <SidebarItem
            href="#"
            icon="local_fire_department"
            label="Label"
            {collapse}
          />
          <SidebarItem
            href="#"
            icon="local_fire_department"
            label="Label"
            {collapse}
          />
          <SidebarItem
            href="#"
            icon="local_fire_department"
            label="Label"
            {collapse}
          />
          <SidebarItem
            href="#"
            icon="local_fire_department"
            label="Label"
            {collapse}
          />
          <SidebarItem
            href="#"
            icon="local_fire_department"
            label="Label"
            {collapse}
          />
        </SidebarGroup>
      </Sidebar>
      <NavCompanySelector slot="footer" {collapse} />
    </NavPrimaryLevel>
  </div>
  <div class="h-lvh flex">
    <NavPrimaryLevel>
      <svelte:fragment slot="header">
        <NavBrand />
        <NavActionButton />
      </svelte:fragment>
      <Sidebar>
        <SidebarGroup>
          <SidebarItem href="#" icon="local_fire_department" label="Label" />
          <SidebarItem href="#" icon="local_fire_department" label="Label" />
          <SidebarItem href="#" icon="local_fire_department" label="Label" />
          <SidebarItem href="#" icon="local_fire_department" label="Label" />
          <SidebarItem href="#" icon="local_fire_department" label="Label" />
        </SidebarGroup>
      </Sidebar>
      <NavCompanySelector slot="footer" />
    </NavPrimaryLevel>
  </div>
</Template>

<Story name="Overview" />
