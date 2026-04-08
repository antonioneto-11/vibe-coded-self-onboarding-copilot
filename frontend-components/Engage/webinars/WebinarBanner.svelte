<script lang="ts">
  import {upcomingWebinarsStore, registerWebinar} from 'Store/engageStore';
  import {onMount} from 'svelte';
  import {currentCompany, currentUser} from 'Store/engage/issuer/CompanyStore';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getElementById} from 'Utility/document';

  let openBanner = false;
  let loading = false;

  const buttonText = $currentUser?.id
    ? 'Reserve Your Seat'
    : 'Sign Up/Log In* to Reserve Your Seat';

  const clickBanner = async () => {
    loading = true;
    const user = $currentUser;
    try {
      if (!user?.id) {
        openSignUpModal();
      } else {
        await registerWebinar(
          $upcomingWebinarsStore.find(
            webinar => webinar.is_registered === false
          )
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      closeBanner();
      loading = false;
    }
  };

  const openSignUpModal = () => {
    openBanner = false;
    getElementById('modal_signin').style.display = 'block';
    const url = new URL(window.location.href);
    url.searchParams.set('company_id', $currentCompany.id.toString());
    url.searchParams.set('signup_type', 'follower');
    window.history.replaceState(null, null, url);
  };

  const closeBanner = () => {
    openBanner = false;
  };

  onMount(() => {
    openBanner =
      $upcomingWebinarsStore.length > 0 &&
      $upcomingWebinarsStore.some(webinar => webinar.is_registered === false);
  });
</script>

{#if openBanner}
  <div class="modal-banner-webinar" data-testid="modal-banner-webinar">
    <div class="modal-banner-webinar-content">
      <h2>Upcoming Webinars</h2>
      <div class="modal-banner-webinar-content-list">
        {#if loading}
          <Spinner size="sm" />
        {:else}
          {#each $upcomingWebinarsStore.filter(webinar => webinar.is_registered === false) as webinar}
            <span>{webinar.title}</span>
            <span>{@html webinar.description}</span>
            <span>{webinar.start_time}</span>
          {/each}
          <div class="modal-banner-webinar-content-list-button mt-4">
            <button
              class="close-banner btn btn-primary btn-lg btn-block"
              on:click={clickBanner}
              data-testid="modal-banner-webinar-button"
            >
              {buttonText}
            </button>
          </div>
          <div
            class="modal-banner-webinar-content-list-button-note"
            data-testid="modal-banner-webinar-button-note"
          >
            *You need to sign up or log in to your DealMaker {$currentCompany?.name}
            investor account prior to reserving your spot on this webinar.
          </div>
        {/if}
      </div>
      <button
        class="close-button"
        on:click={closeBanner}
        data-testid="modal-banner-webinar-close-button"
      >
        &times;
      </button>
    </div>
  </div>
{/if}

<style lang="scss">
  .modal-banner-webinar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-banner-webinar-content {
    background-color: white;
    padding: 2.5rem;
    border-radius: 1.25rem;
    width: 80%;
    max-width: 50rem;
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
  }

  .modal-banner-webinar-content h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .modal-banner-webinar-content-list {
    font-size: 1.2rem;
  }

  .modal-banner-webinar-content-list span {
    display: block;
    margin-bottom: 1rem;
  }

  .modal-banner-webinar-content-list-button button {
    font-size: 1.2rem;
    padding: 1rem 2rem;
  }

  .close-button {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #666;
    padding: 0.3125rem;
    line-height: 1;
  }

  .close-button:hover {
    color: #000;
  }

  .modal-banner-webinar-content-list-button-note {
    font-size: 0.8rem;
    color: #666;
    margin-top: 0.5rem;
    text-align: center;
  }
</style>
