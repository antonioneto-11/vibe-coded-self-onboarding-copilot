<script lang="ts">
  import type {CompanyEmployee} from 'Store/engage/issuer/CompanyAssociatesStore';

  export let associate: CompanyEmployee;
</script>

<div class="form-group">
  <label for="email" data-testid="email">Email Address</label>
  <input
    class="form-control"
    bind:value={associate.email}
    placeholder="example@company.com"
    type="text"
    name="associate[email]"
    id="email"
    required
  />
</div>
<div class="name-container">
  <div class="form-group associate-input">
    <label for="first_name" data-testid="first_name">First Name</label>
    <input
      class="form-control"
      bind:value={associate.first_name}
      placeholder="John"
      type="text"
      name="associate[first_name]"
      id="first_name"
      required
    />
  </div>
  <div class="form-group associate-input">
    <label for="last_name" data-testid="last_name">Last Name</label>
    <input
      class="form-control"
      bind:value={associate.last_name}
      placeholder="Appleseed"
      type="text"
      name="associate[last_name]"
      id="last_name"
      required
    />
  </div>
</div>
<div class="admin-container">
  <input
    class="admin-input"
    bind:checked={associate.company_admin}
    id="company_admin"
    type="checkbox"
    data-testid="admin-input"
  />
  <label class="admin-label" for="company_admin">
    Grant administration privileges
    <small>
      If the associate is granted administration privileges, they'll be able to
      manage company documents, news releases, and shareholders on behalf of
      Demonstration Corporation.
    </small>
  </label>
</div>

<style lang="postcss">
  .name-container {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }

  .associate-input {
    width: 48%;
  }

  .admin-container {
    position: relative;
    display: block;
    padding-left: 2.25rem;
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .admin-input {
    position: absolute;
    opacity: 0;

    &:checked ~ .admin-label::before {
      border-color: var(--primary);
      background-color: var(--primary);
    }

    &:checked ~ .admin-label::after {
      background-color: #fff;
      transform: translateX(0.75rem);
    }
  }

  .admin-label {
    position: relative;
    display: flex;
    flex-direction: column;
    color: #504c49;

    & small {
      color: #857f7a;
      font-size: 0.775rem;
      line-height: 1.2rem;
    }

    &::before {
      display: block;
      position: absolute;
      content: '';
      background-color: #fff;
      border: #857f7a solid 0.063rem;
      box-shadow: inset 0 0.063rem 0.063rem rgb(0 0 0 / 8%);
      height: 1rem;
      top: 0.25rem;
      left: -2.25rem;
      pointer-events: all;
      border-radius: 0.5rem;
      transition:
        background-color 0.15s ease-in-out,
        border-color 0.15s ease-in-out,
        box-shadow 0.15s ease-in-out;
      width: 1.75rem;
    }

    &::after {
      display: block;
      position: absolute;
      content: '';
      top: 0.375rem;
      left: -2.125rem;
      width: 0.75rem;
      height: 0.75rem;
      background-color: #857f7a;
      border-radius: 0.5rem;
      transition:
        transform 0.15s ease-in-out,
        background-color 0.15s ease-in-out,
        border-color 0.15s ease-in-out,
        box-shadow 0.15s ease-in-out,
        -webkit-transform 0.15s ease-in-out;
    }
  }
</style>
