<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Modal} from 'Catalyst/components/Modal';
  import {Switch} from 'Catalyst/components/Switch';
  import type {ModalProps} from 'Catalyst/components/Modal';
  import type {CompanyEmployee} from 'Store/engage/issuer/CompanyAssociatesStore';

  export let associate: CompanyEmployee;
  export let open: ModalProps['open'] = false;

  $: isDisabled = Object.values(associate).every(v => !v);
</script>

<CatalystApp>
  <Modal bind:open title="Invite team member">
    <svelte:fragment slot="body">
      <div class="p-6">
        <div class="flex">
          <input
            class="form-input"
            name="associate[first_name]"
            placeholder="First name"
            required
            type="text"
            bind:value={associate.first_name}
          />
          <input
            class="ml-2 form-input"
            name="associate[last_name]"
            placeholder="Last name"
            required
            type="text"
            bind:value={associate.last_name}
          />
        </div>
        <input
          class="form-input !mt-4"
          name="associate[email]"
          placeholder="email@website.com"
          required
          type="text"
          bind:value={associate.email}
        />
        <div class="flex !mt-4 items-center">
          <Switch bind:checked={associate.company_admin} />
          <span class="ml-2 switch-label">Grant administration privileges</span>
        </div>
      </div>
    </svelte:fragment>
    <svelte:fragment slot="footer">
      <Button disabled={isDisabled} label="Invite" type="submit" />
    </svelte:fragment>
  </Modal>
</CatalystApp>

<style lang="scss">
  .form-input {
    background: #ffffff;
    border-radius: 8px;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    color: #101828;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.875rem;
    width: 100%;

    &::placeholder {
      color: #667085;
    }
  }

  .switch-label {
    color: #1d2939;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.42857;
  }
</style>
