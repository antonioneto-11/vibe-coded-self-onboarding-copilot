<script lang="ts">
  import {investorNotificationStore} from 'Store/NotificationStore';
  import type {Notification} from 'Store/NotificationStore';
  import ConditionalLink from 'Components/dashboard/Conditionals/ConditionalLink.svelte';
  import {fly} from 'svelte/transition';
  import {createEventDispatcher} from 'svelte';

  export let notification: Notification = null;

  const ndate = notification
    ? new Date(notification.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;
  let visible = true;
  const dispatch = createEventDispatcher();

  const dismissNotification = async () => {
    try {
      await investorNotificationStore.dismissNotification(notification);
      visible = !visible;
      dispatch('visible', visible);
    } catch (error) {
      alert(error);
    }
  };
</script>

{#if visible}
  <div
    class="container"
    transition:fly={{x: 10, duration: 200}}
    data-testid="notification-wrapper"
  >
    <div class="card-container">
      <div class="content">
        <ConditionalLink
          condition={notification.link !== null}
          link={notification.link}
        >
          <div class="notification-info float-container">
            <div>
              {#if !notification.unopened}
                <div
                  class="notification-bubble"
                  data-testid="notification-bubble"
                />
              {/if}
              {#if notification.logoUrl}
                <img
                  src={notification.logoUrl}
                  alt="Logo"
                  class="notification-logo"
                  data-testid="notification-card-logo"
                />
              {/if}
            </div>
            <div class="notification-text">
              <div class="title truncate">
                <strong>{notification.title}</strong>
              </div>
              <div class="subtitle">
                <strong>{notification.subTitle}</strong>
              </div>
              <div class="creation-time">
                {ndate}
              </div>
            </div>
          </div>
        </ConditionalLink>
        <div class="dropdown">
          <div
            class="dots-menu"
            data-testid="dots-menu"
            on:click={dismissNotification}
            on:keydown={dismissNotification}
            role="button"
            tabindex="0"
          >
            <strong>x</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  .container {
    padding-bottom: 0.875rem;
  }
  .card-container {
    box-shadow: 0px 0px 5px #6383a226;
    border-radius: 0.625rem;
    border: 0.7px solid #f0f0f0;
    background: #ffffff;
  }
  .content {
    position: relative;
    padding: 1rem;
  }
  .notification-info {
    display: flex;
  }
  .notification-logo {
    width: 3rem;
    height: 3rem;
    border-radius: 0.5rem;
    display: block;
    object-fit: scale-down;
  }
  .notification-text {
    padding: 0 1rem;
    width: 80%;
  }
  .notification-bubble {
    display: block;
    width: 0.938rem;
    height: 0.938rem;
    position: absolute;
    border-radius: 50%;
    background-color: #508a84;
    z-index: 2;
    margin-top: -0.313rem;
    margin-left: -0.313rem;
    box-shadow: 0rem 0rem 0.313rem #6383a226;
  }
  .title {
    font-size: 0.875rem;
    word-break: break-word;
  }
  .subtitle {
    font-size: 0.75rem;
    color: grey;
  }
  .creation-time {
    font-size: 0.625rem;
    padding-top: 0.8rem;
  }
  .dots-menu {
    font-size: 1.188rem;
    color: grey;
    margin-top: -0.2rem;
    position: absolute;
    top: 0rem;
    right: -0.313rem;
  }
  .dots-menu:hover,
  .dots-menu:focus {
    cursor: pointer;
    color: black;
  }

  .dropdown {
    position: absolute;
    top: 0.9rem;
    right: 1rem;
    padding: 0.0625rem;
  }

  .truncate {
    display: inline-block;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: 0;
  }
</style>
