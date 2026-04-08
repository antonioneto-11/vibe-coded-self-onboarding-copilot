<script lang="ts">
  import {currentUser} from 'Store/currentUserStore';
  import {sveltekitContext} from 'Store/sveltekit/store';
  export let token: string;
  export let investorId: number | undefined = undefined;
  export let investorName: string = '';
  export let investorEmail: string = '';
  export let investorCreatedAt: string = '';
  export let investorCheckoutState: string = '';
  export let issuerAhaToken: string = '';

  if (!token || typeof token !== 'string') {
    throw Error(
      'DealMaker Userpilot Error: Token must be set before rendering the Userpilot component'
    );
  }

  window.userpilotSettings = {token};

  let userpilotReady = false;

  const initializeUserpilot = () => {
    userpilotReady = true;

    if ($sveltekitContext) {
      const userpilot = window.userpilot;
      const userpilotContext = $currentUser.userpilotContext;
      userpilot.identify(userpilotContext.id, {
        name: userpilotContext.name,
        email: userpilotContext.email,
        created_at: userpilotContext.created_at,
        sign_in_count: userpilotContext.sign_in_count,
        investments_status: userpilotContext.investments_status,
        investments_deals: userpilotContext.investments_deals,
        company: userpilotContext.company,
      });

      userpilot.on('survey_completed', () => {
        userpilot.identify(userpilotContext.id, {
          SURVEY_URL: window.location.href,
        });
      });
    }
  };

  const initializeCheckoutUserpilot = () => {
    // https://docs.userpilot.com/article/23-identify-users-track-custom-events
    // IMPORTANT: If your user's data changes in some way without a page load,
    // you should call the userpilot.identify() function again.
    if (!investorId) {
      console.warn('No investor with an ID found for Userpilot');
      return;
    }

    window.userpilot.identify(String(investorId), {
      name: investorName,
      email: investorEmail,
      created_at: investorCreatedAt,
      checkout_state: investorCheckoutState,
    });
  };

  const initializeAhaWidget = () => {
    if (!issuerAhaToken) {
      console.warn('No AHA token found for Userpilot');
      return;
    }

    window['aha-widget'] = 'aha';
    window.aha =
      window.aha ||
      function () {
        (window.aha.q = window.aha.q || []).push(arguments);
      };
    window.aha('initialize', {
      account: 'dealmaker1',
      applicationId: issuerAhaToken,
      user: {
        id: $currentUser.id,
        name: $currentUser.full_name,
        email: $currentUser.email,
      },
    });
  };

  $: if (
    userpilotReady &&
    !$sveltekitContext &&
    investorId &&
    investorCheckoutState
  ) {
    initializeCheckoutUserpilot();
  }

  $: if (
    userpilotReady &&
    $sveltekitContext &&
    issuerAhaToken &&
    !investorId &&
    !investorCheckoutState
  ) {
    initializeAhaWidget();
  }
</script>

<svelte:head>
  <script
    async
    src="https://js.userpilot.io/sdk/latest.js"
    on:load={initializeUserpilot}
  ></script>
  <script async src="https://cdn.aha.io/assets/feedback/feedback.js"></script>
</svelte:head>
