<script lang="ts">
  import {apiRequestBaseUrl} from 'Store/InvestorFlowStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Application from 'Catalyst/components/Application/Application.svelte';
  import {NavTitleDefault} from 'Catalyst/components/NavTitleDefault';

  apiRequestBaseUrl.set(new URL(window.location.origin));
</script>

<CatalystApp>
  <Application>
    <NavTitleDefault
      slot="header-left"
      label="Incident Dashboard"
      icon="monitor_heart"
    />
    <slot name="header-right" slot="header-right" />
    <div slot="content" class="content">
      <slot />
    </div>
  </Application>
</CatalystApp>

<style lang="scss">
  .content {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
</style>
