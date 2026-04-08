<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';
  import {writable, type Writable} from 'svelte/store';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {FormControl} from 'Catalyst/components/FormControl';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {Button} from 'Catalyst/components/Button';
  import {Card} from 'Catalyst/components/Card';
  import {alerts} from 'Store/globalStore';
  import type {User} from 'Store/session/userStore';
  import {userStore, validationSchema} from 'Store/session/userStore';
  import {
    currentCompany,
    currentUser as currentUserStore,
  } from 'Store/engage/issuer/CompanyStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';

  let isVisible = true;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (data: any): Promise<void> => {
    isLoading = true;
    try {
      const updatedUser = await userStore.updatePassword(
        data.detail.data.password
      );
      if (updatedUser) {
        currentUserStore.update(user => ({...user, guest_enabled: false}));
        isVisible = false;
        alerts.add('success', 'Password set successfully');
      } else {
        alerts.add('danger', 'Password set failed');
      }
    } catch (error) {
      console.error(error);
      alerts.add('danger', 'Password set failed');
    }
    isLoading = false;
  };

  let isLoading: boolean = false;
  let errorList: Writable<object> = writable({});
  let password: string = '';
  let confirmPassword: string = '';
  let currentUser: User = {
    id: 0,
    email: '',
    full_name: '',
    last_name: '',
    guest: false,
  };

  onMount(async () => {
    currentUser = await userStore.getUser();
  });

  let formEl: SvelteComponentTyped;
  let isValid: boolean = false;
</script>

{#if isVisible}
  <CatalystApp>
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-testid="set-password-modal"
    >
      <div
        class="fixed inset-0 bg-[--modal-slots-backdrop-surface] opacity-50 backdrop-blur-[--modal-slots-backdrop-backdrop-filter-blur]"
      />

      <Card elevation={1} class="relative z-10 max-w-md w-full">
        <div class="flex flex-col gap-6">
          <div class="text-center">
            <h2
              class="text-[--modal-slots-title-color] [font:--modal-slots-title-typography] font-[--modal-slots-title-font-weight] text-xl"
            >
              Congratulations!
            </h2>
            <p class="text-sm mt-2" data-testid="set-password-welcome-test">
              Welcome to {$currentCompany.name} investor portal {currentUser.email}!
              Please set your password.
            </p>
          </div>

          <Form
            id="set-password"
            class="flex flex-col gap-4"
            schema={validationSchema}
            bind:this={formEl}
            on:submit={onSubmit}
            bind:valid={isValid}
            bind:errorList
            validateOnBlur
          >
            <FormControl forName="password">
              <span class="font-semibold text-sm">Password</span>
              <TextInput
                bind:value={password}
                id="password"
                name="password"
                type="password"
                placeholder="Create a strong password"
                invalid={$errorList['password']}
                autocomplete="off"
              />
            </FormControl>

            <FormControl
              forName="confirmPassword"
              helperText="Make sure passwords match"
            >
              <span class="font-semibold text-sm">Confirm password</span>
              <TextInput
                bind:value={confirmPassword}
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                invalid={$errorList['confirmPassword']}
                autocomplete="off"
              />
            </FormControl>

            <Button
              data-testid="submit-button"
              type="submit"
              size="lg"
              disabled={!isValid || isLoading}
              class="w-full"
              label="Submit"
            />
          </Form>
        </div>
      </Card>
    </div>
  </CatalystApp>
{/if}
