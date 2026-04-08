<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavSecondaryLevel} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Secondary Level',
    component: NavSecondaryLevel,
  };
</script>

<script lang="ts">
  import {NavTitleDeal} from 'Catalyst/components/NavTitleDeal';
  import {NavTitleDefault} from 'Catalyst/components/NavTitleDefault';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {Sidebar} from 'Catalyst/components/Sidebar';
</script>

<Template>
  <div class="h-lvh flex">
    <NavSecondaryLevel>
      <NavTitleDeal slot="header" />
      <Sidebar>
        <SidebarGroup>
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
        </SidebarGroup>
      </Sidebar>
      <SidebarItem slot="footer" label="Footer Label" />
    </NavSecondaryLevel>
    <NavSecondaryLevel>
      <NavTitleDefault slot="header" />
      <Sidebar>
        <SidebarGroup>
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
        </SidebarGroup>
      </Sidebar>
      <SidebarItem slot="footer" label="Footer Label" />
    </NavSecondaryLevel>
    <NavSecondaryLevel collapse>
      <NavTitleDeal slot="header" />
      <Sidebar>
        <SidebarGroup>
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
        </SidebarGroup>
      </Sidebar>
      <SidebarItem slot="footer" label="Footer Label" />
    </NavSecondaryLevel>
    <NavSecondaryLevel collapse>
      <NavTitleDefault slot="header" />
      <Sidebar>
        <SidebarGroup>
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
          <SidebarItem href="#" label="Label" />
        </SidebarGroup>
      </Sidebar>
      <SidebarItem slot="footer" label="Footer Label" />
    </NavSecondaryLevel>
  </div>
</Template>

<Story name="Overview" />
