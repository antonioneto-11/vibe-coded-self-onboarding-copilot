<script lang="ts">
  import Content from './PublicInfoContent/Content.svelte';
  import Modal from './Modal/Modal.svelte';
  import {modal} from 'Store/ModalStore';
  import {currentCompany} from 'Store/companiesStore';
  import type {Company} from 'Store/companiesStore';

  export let company: Company;

  currentCompany.set(company);
</script>

<Modal show={$modal}>
  <Content />
</Modal>
