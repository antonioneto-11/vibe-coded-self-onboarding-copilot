<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Sidebar} from '.';
  import SidebarItem from '../SidebarItem/SidebarItem.svelte';
  import SidebarGroup from '../SidebarGroup/SidebarGroup.svelte';
  import Avatar from 'Catalyst/components/Avatar/Avatar.svelte';
  import {getElementById} from 'Utility/document';

  export const meta = {
    title: 'Organisms/Sidebar',
    component: Sidebar,
  };

  const label = 'group title';
  const range = Array.from({length: 10}, (_, i) => i);

  const scrollToSection = target => {
    const inputTarget = getElementById(target);
    if (inputTarget)
      inputTarget.scrollIntoView({block: 'center', behavior: 'smooth'});
  };
</script>

<Template>
  <div class="flex flex-col gap-y-3">
    <div>
      <Sidebar collapse={false}>
        <SidebarGroup>
          <SidebarItem
            label="Label"
            href="label/path"
            icon="local_fire_department"
            trailingIcon="open_in_new"
          />
          <SidebarItem
            label="Label"
            href="/iframe.html"
            icon="local_fire_department"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
        </SidebarGroup>
        <SidebarGroup {label}>
          <SidebarItem label="Label" icon="local_fire_department" />
          <SidebarItem label="Label" icon="local_fire_department" />
          <SidebarItem label="Label" icon="local_fire_department" />
        </SidebarGroup>
      </Sidebar>
      <Sidebar collapse={true}>
        <SidebarGroup>
          <SidebarItem
            label="Label"
            badge="Label"
            href="/iframe.html"
            icon="local_fire_department"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
        </SidebarGroup>
        <SidebarGroup {label}>
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
          />
        </SidebarGroup>
      </Sidebar>
      <Sidebar collapse={true}>
        <SidebarGroup>
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
            style="darker"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            href="/iframe.html"
            icon="local_fire_department"
            style="darker"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
            style="darker"
          />
        </SidebarGroup>
        <SidebarGroup {label}>
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
            style="darker"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
            style="darker"
          />
          <SidebarItem
            label="Label"
            badge="Label"
            icon="local_fire_department"
            style="darker"
          />
        </SidebarGroup>
      </Sidebar>
    </div>
    <div>
      <h1 class="my-10 text-xl font-medium">Sticky</h1>
      <div
        class="inline-flex overflow-y-auto border h-80 border-gray styled-scrollbar"
      >
        <div>
          <span id="section1">Section 1</span>
          <div class="flex flex-wrap gap-4 m-10">
            {#each range as _}
              <Avatar alt={_} size="xl" />
            {/each}
          </div>
          <span id="section2">Section 2</span>
          <div class="flex flex-wrap gap-4 m-10">
            {#each range as _}
              <Avatar alt={_} size="xl" />
            {/each}
          </div>
        </div>
        <Sidebar style="sticky">
          <SidebarGroup label="Group 1">
            <SidebarItem
              label="Label"
              on:click={() => scrollToSection('section2')}
              style="sticky"
            />
            <SidebarItem
              label="Label"
              on:click={() => scrollToSection('section2')}
              style="sticky"
            />
          </SidebarGroup>
          <SidebarGroup label="Group 2">
            <SidebarItem
              label="Label"
              on:click={() => scrollToSection('section1')}
              style="sticky"
            />
            <SidebarItem
              label="Label"
              on:click={() => scrollToSection('section1')}
              style="sticky"
            />
            <SidebarItem
              label="Label"
              on:click={() => scrollToSection('section1')}
              style="sticky"
              selected
            />
          </SidebarGroup>
        </Sidebar>
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
