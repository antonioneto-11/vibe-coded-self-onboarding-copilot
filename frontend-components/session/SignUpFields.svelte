<script lang="ts">
  import {
    confirmationPasswordTooltip,
    emailTooltip,
    firstNameTooltip,
    lastNameTooltip,
    passwordTooltip,
    signUpErrorsStore,
  } from 'Store/SessionStore';
  import Input from './common/Input.svelte';

  // Sign up fields variables
  let firstName: string = '';
  let lastName: string = '';
  let email: string = '';
  let password: string = '';
  let confirmationPassword: string = '';

  // Function calls for handling validations
  $: signUpErrorsStore.validateEmptyness(
    firstName,
    'user[first_name]',
    "First name can't be blank"
  );
  $: signUpErrorsStore.validateEmptyness(
    lastName,
    'user[last_name]',
    "Last name can't be blank"
  );
  $: signUpErrorsStore.checkEmailError(email);
  $: (signUpErrorsStore.validatePassword(password),
    signUpErrorsStore.validateConfirmationPassword(
      password,
      confirmationPassword
    ));
  $: signUpErrorsStore.validateConfirmationPassword(
    password,
    confirmationPassword
  );
</script>

<div class="signup-container">
  <div class="form-inputs">
    <Input
      id="first_name"
      name="user[first_name]"
      placeholder="First Name"
      icon="profile"
      bind:value={firstName}
      isValid={$signUpErrorsStore['user[first_name]'].isValid}
      onFocus={() => firstNameTooltip.set(true)}
      onBlur={() => firstNameTooltip.set(false)}
      bind:tooltipListener={$firstNameTooltip}
    />
    <Input
      id="last_name"
      name="user[last_name]"
      placeholder="Last Name"
      icon="profile"
      bind:value={lastName}
      isValid={$signUpErrorsStore['user[last_name]'].isValid}
      onFocus={() => lastNameTooltip.set(true)}
      onBlur={() => lastNameTooltip.set(false)}
      bind:tooltipListener={$lastNameTooltip}
    />
    <Input
      id="email"
      name="user[email]"
      placeholder="Email"
      icon="mail"
      isValid={$signUpErrorsStore['user[email]'].isValid}
      bind:value={email}
      onFocus={() => emailTooltip.set(true)}
      onBlur={() => emailTooltip.set(false)}
      bind:tooltipListener={$emailTooltip}
      type={'email'}
    />
    <Input
      id="password"
      name="user[password]"
      placeholder="Password"
      type="password"
      icon="lock"
      isValid={$signUpErrorsStore['user[password]'].isValid}
      bind:value={password}
      onFocus={() => passwordTooltip.set(true)}
      onBlur={() => passwordTooltip.set(false)}
      bind:tooltipListener={$passwordTooltip}
      minlength="10"
      maxlength="64"
    />
    <Input
      id="password_confirmation"
      name="user[password_confirmation]"
      placeholder="Confirm Password"
      type="password"
      icon="lock"
      isValid={$signUpErrorsStore['user[password_confirmation]'].isValid}
      bind:value={confirmationPassword}
      onFocus={() => confirmationPasswordTooltip.set(true)}
      onBlur={() => confirmationPasswordTooltip.set(false)}
      bind:tooltipListener={$confirmationPasswordTooltip}
    />
  </div>
</div>
