<script lang="ts">
  import SidebarItem from 'Catalyst/components/SidebarItem/SidebarItem.svelte';
  import SidebarGroup from 'Catalyst/components/SidebarGroup/SidebarGroup.svelte';
  import Sidebar from 'Catalyst/components/Sidebar/Sidebar.svelte';
  import {scrollElementIntoView} from 'Utility/element/scroll';
  import type {TemplateSections} from 'Types/Editor/template';
  import {debounce} from 'lodash';

  export let items: TemplateSections = [];
  export let selectedSection: string = items[0]?.section;

  const handleClick = (step: string): void => {
    scrollElementIntoView(step);
    selectedSection = step;
  };
</script>

<div class="inline-flex w-full" data-testid="sticky-sidebar">
  <slot />
  <div class="block">
    <Sidebar style="sticky">
      <SidebarGroup label="Category">
        {#each items as item}
          <SidebarItem
            label={item.label}
            on:click={debounce(() => handleClick(item.section), 200)}
            selected={selectedSection === item.section}
            style="sticky"
          />
        {/each}
      </SidebarGroup>
    </Sidebar>
  </div>
</div>
