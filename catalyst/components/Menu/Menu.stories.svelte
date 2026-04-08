<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Menu} from '.';

  export const meta = {
    title: 'Organisms/Menu/Menu',
    component: Menu,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import {MenuItemAction} from 'Catalyst/components/MenuItemAction';
  import {MenuItemAvatarImage} from 'Catalyst/components/MenuItemAvatarImage';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
</script>

<Template>
  <div class="space-y-4 text-center">
    <div>
      <Button label="Default" />
      <Menu style="default">
        <MenuItemDefault label="Label" leadingIcon="skull" />
        <MenuItemDefault label="Label" leadingIcon="skull" />
        <MenuItemDefault label="Label" leadingIcon="skull" />
        <MenuDivider />
        <MenuItemDefault label="Label" leadingIcon="skull" />
        <MenuItemDefault label="Label" leadingIcon="skull" />
        <MenuItemDefault label="Label" leadingIcon="skull" />
      </Menu>
    </div>
    <div>
      <Button label="Action" />
      <Menu style="actionDropdown">
        <MenuItemAction label="Label" leadingIcon="skull" />
        <MenuItemAction label="Label" leadingIcon="skull" />
        <MenuItemAction label="Label" leadingIcon="skull" />
        <MenuDivider />
        <MenuItemAction label="Label" leadingIcon="skull" />
        <MenuItemAction label="Label" leadingIcon="skull" />
        <MenuItemAction label="Label" leadingIcon="skull" />
      </Menu>
    </div>
    <div>
      <Button label="Company" />
      <Menu style="companyDropdown">
        <MenuItemAvatarImage header="Header" label="Label" />
        <MenuItemAvatarImage header="Header" label="Label" />
        <MenuItemAvatarImage header="Header" label="Label" />
        <MenuDivider />
        <MenuItemAvatarImage header="Header" label="Label" />
        <MenuItemAvatarImage header="Header" label="Label" />
        <MenuItemAvatarImage header="Header" label="Label" />
      </Menu>
    </div>
  </div>
</Template>

<Story name="Overview" />

<Story name="MultiLevel">
  <div class="p-8">
    <Button label="Group By" />
    <Menu>
      <MenuItemDefault label="Dimensions" trailingIcon="chevron_right" />
      <Menu placement="right-start" trigger="hover">
        <MenuItemDefault label="Ad Name" />
        <MenuItemDefault label="Campaign" />
        <MenuItemDefault label="Ad Set" />
        <MenuItemDefault label="Platform" />
      </Menu>

      <MenuItemDefault label="Metrics" trailingIcon="chevron_right" />
      <Menu placement="right-start" trigger="hover" scrollable>
        <MenuItemDefault label="Funded" />
        <MenuItemDefault label="Starts" />
        <MenuItemDefault label="Impressions" />
        <MenuItemDefault label="Traffic" />
        <MenuItemDefault label="TOFU ROAS" />
        <MenuItemDefault label="Funded ROAS" />
        <MenuItemDefault label="Click through rate" />
        <MenuItemDefault label="Cost per click" />
        <MenuItemDefault
          label="Deeply nested Menu Item"
          trailingIcon="chevron_right"
        />
        <Menu placement="right-start" trigger="hover">
          <MenuItemDefault label="Link 1" />
          <MenuItemDefault label="Link 2" />
          <MenuItemDefault label="Link 3" />
        </Menu>
      </Menu>
    </Menu>
  </div>
</Story>
