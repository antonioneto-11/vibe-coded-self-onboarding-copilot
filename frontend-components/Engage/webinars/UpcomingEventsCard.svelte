<script lang="ts">
  import type {WebinarSession} from 'Store/engageStore';
  import WebinarRegistrationModal from 'Components/Engage/webinars/WebinarRegistrationModal.svelte';
  import {upcomingWebinarsStore} from 'Store/engageStore';

  let isModalOpen = false;
  let selectedWebinar: WebinarSession = {
    id: 0,
    title: '',
    start_time: '',
    registrants_count: 0,
    is_registered: false,
  };

  const onRegister = webinar => {
    isModalOpen = true;
    selectedWebinar = webinar;
  };

  const closeModal = () => {
    isModalOpen = false;
  };
</script>

{#if isModalOpen}
  <WebinarRegistrationModal
    isOpen={isModalOpen}
    on:close={closeModal}
    webinar={selectedWebinar}
  />
{/if}

<div class="main-companycard" data-testid="upcoming-events-card">
  <div class="row">
    <div class="col-12">
      <div class="text-card">Upcoming Events</div>
      <div class="details">
        {#each $upcomingWebinarsStore as upcomingWebinar}
          <div style="border-bottom: 1px solid #d9d9d9; padding: 1rem 0;">
            <span
              style="font-size: 16px; font-weight: bold; margin-bottom: 5px;"
            >
              {upcomingWebinar.title}
            </span>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-calendar-clock"
                ><path
                  d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"
                /><path d="M16 2v4" /><path d="M8 2v4" /><path
                  d="M3 10h5"
                /><path d="M17.5 17.5 16 16.3V14" /><circle
                  cx="16"
                  cy="16"
                  r="6"
                /></svg
              >
              <span>{upcomingWebinar.start_time}</span>
            </div>

            <div>
              {#if upcomingWebinar.is_registered}
                <div
                  class="button-url"
                  style="border: 1px solid var(--primary); color: var(--primary); display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 0.3rem;"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-circle-check"
                    ><circle cx="12" cy="12" r="10" /><path
                      d="m9 12 2 2 4-4"
                    /></svg
                  >
                  <span>Registered</span>
                </div>
              {:else}
                <button
                  class="btn-primary w-100 mt-3 py-1"
                  on:click={() => onRegister(upcomingWebinar)}
                  >Register now</button
                >
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style lang="postcss">
  .main-companycard {
    background-color: #ffffff;
    min-height: 5.625rem;
    width: 100%;
    height: auto;
    margin: auto;
    padding: 1rem;
    margin-bottom: 1rem;
  }

  .button-url {
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-height: 2rem;
    background: #ffffff;
    border: 1px solid #d9d9d9;
    box-sizing: border-box;
    border-radius: 0.25rem;
    margin-top: 0.5rem;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #262626;

    & a {
      text-align: center;
      padding: 0.4rem 1rem;
      height: 100%;
      width: 100%;
    }
  }

  .text-card {
    font-style: normal;
    font-weight: 600;
    font-size: 0.75rem;
    line-height: 1rem;
    text-transform: uppercase;
    color: #262626;
  }

  .details {
    font-size: 0.875rem;
    margin: 1rem 0rem 1.5rem 0rem;
    display: flex;
    flex-direction: column;
    color: #595959;
    font-weight: 500;
    line-height: 1.5rem;

    & .text-right {
      text-align: right;
      width: 50%;
      height: auto;
      position: relative;
      float: left;
    }

    & .text-left {
      text-align: left;
      width: 50%;
      height: auto;
      position: relative;
      float: left;
    }
  }

  .details > div:last-child {
    border-bottom: none !important;
    padding: 0 !important;
  }
</style>
