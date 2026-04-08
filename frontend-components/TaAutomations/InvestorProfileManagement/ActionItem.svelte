<script lang="ts">
  import {
    profileManagementModalOpen,
    currentStage,
  } from 'Store/taAutomations/investorProfileManagement';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Icon} from 'Catalyst/components/Icon';

  const openModal = () => {
    currentStage.set(null);
    profileManagementModalOpen.set(true);
  };
</script>

<CatalystApp>
  <button
    class="dropdown-item cursor-pointer flex items-center focus:outline-none"
    on:click={openModal}
  >
    Investor Profiles &nbsp;
    <Icon name="crowdsource" />
  </button>
</CatalystApp>
