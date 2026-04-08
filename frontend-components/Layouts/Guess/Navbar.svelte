<script lang="ts">
  import Plus from 'Components/Common/icons/Plus.svelte';
  import DMLogoLight from 'Components/Common/icons/DMLogoLight.svelte';
  import {getElementById} from 'Utility/document';

  export let logo: string = '';
  export let companyId: number;
  export let error: string;

  const dispatchEngageEvent = () => {
    document.dispatchEvent(
      new CustomEvent('GTM-EVENT:engageClick', {
        detail: {
          label: 'MemberPortal',
          companyId: companyId,
          engageClick: 'Follow',
        },
      })
    );
  };

  // this function is used to display the modal in viewcomponents found in app/views/companies/portal/index.html.haml,
  // it is important to note before making a change to this function.
  const showSessionModal = (type: string) => {
    getElementById('modal_signin').style.display = 'block';
    const url = new URL(window.location.href);
    url.searchParams.set('company_id', companyId.toString());

    dispatchEngageEvent();

    if (type === 'follow') {
      url.searchParams.set('signup_type', 'follower');
    } else {
      url.searchParams.delete('signup_type');
    }
    window.history.replaceState(null, null, url);
  };

  $: {
    if (error) {
      getElementById('modal_signin').style.display = 'block';
    }
  }
</script>

<div class="navbar-container">
  <div class="logo-container">
    {#if logo}
      <img
        src={logo}
        alt="Dealmaker"
        class="logo-footer"
        data-testid="company-logo"
      />
    {:else}
      <div data-testid="dm-logo"><DMLogoLight /></div>
    {/if}
  </div>
  <div class="buttons-container">
    <button
      class="btn btn-primary btn-sm follow-btn mx-2"
      data-testid="follow"
      on:click={() => showSessionModal('follow')}
    >
      <Plus /> Follow
    </button>
    <button
      class="btn btn-outline-primary btn-sm sign-in-btn mx-2"
      on:click={() => showSessionModal('signin')}
      data-testid="signin"
      >Sign In
    </button>
  </div>
</div>

<style>
  .navbar-container {
    display: flex;
    justify-content: space-between;
    height: 4.3rem;
    align-items: center;
    background-color: #fff;
  }

  .logo-container {
    width: 100%;
    max-width: 12rem;
    display: flex;
    justify-content: left;
    flex-direction: unset;
    flex-wrap: wrap;
    align-content: center;
    margin: 0.5rem 0.5rem 0.5rem 2rem;
    & img {
      max-height: 3.5rem;
      max-width: 10rem;
      height: auto;
      width: auto;
      flex-wrap: wrap;
    }
  }

  .buttons-container {
    display: flex;
    justify-content: end;
    align-items: left;
    width: 100%;
    margin: 1rem;
  }

  .sign-in-btn {
    color: #262626;
    border: 1px solid #262626;
    width: 5rem;
    &:hover {
      background-color: #f5f5f5;
    }
  }

  .follow-btn {
    width: 6rem;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
  }
</style>
