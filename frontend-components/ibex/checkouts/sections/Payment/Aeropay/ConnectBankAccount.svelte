<script lang="ts">
  import {tick} from 'svelte';

  import {create} from 'Utility/ibex/aeropay/user';
  import {credentials} from 'Utility/ibex/aeropay/fastLink';
  import {createBankAccount} from 'Utility/ibex/aeropay/bankAccount';

  import {bankAccountsStore} from 'Store/aeropay/BankAccountsStore';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {alerts} from 'Store/globalStore';

  import Modal from 'Ui/Modal.svelte';
  import OtpVerificationModal from 'Components/ibex/twilio/OtpVerificationModal.svelte';
  import ConnectAccountButton from 'Components/ibex/checkouts/sections/Payment/ConnectAccountButton.svelte';

  let isLoading = false;

  let isModalOpened: boolean = false;
  let isTwilioModalOpened: boolean = false;

  const handleClick = () => {
    isLoading = true;
    if ($investor.aeropay_user_exists) {
      getCredentials();
    } else {
      isTwilioModalOpened = true;
    }
  };

  const createAccount = async () => {
    isLoading = true;

    try {
      await create($investor.subscription_id);

      investor.update(investor => {
        return {...investor, aeropay_user_exists: true};
      });

      getCredentials();
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };

  const getCredentials = async () => {
    try {
      const data = await credentials($investor.subscription_id);
      isModalOpened = true;

      // wait for modal to be in DOM so fastlink can find it's container element
      await tick();
      openFastLink(data.fastlinkURL, data.token, data.username);
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const addAccount = async (data: any, token: any, username: any) => {
    isLoading = true;

    const body = {
      bank_account: {
        token: token,
        accountId: data.sites[0].accountId,
        externalBankAccountId: username,
        providerAccountId: data.sites[0].providerAccountId,
      },
    };
    try {
      const response = await createBankAccount($investor.subscription_id, body);

      bankAccountsStore.add(response.bankAccount);

      alerts.add('success', response.message, true, true);
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validResponseData = (data: any) => {
    if (
      data.action === 'exit' &&
      data.fnToCall === 'accountStatus' &&
      data.sites[0] &&
      data.sites[0].status === 'SUCCESS'
    ) {
      return true;
    } else {
      return false;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openFastLink = (linkUrl: any, token: any, username: any) => {
    const errorMessage =
      'An error occured and we were not able to add your bank account, please try again.';
    window.fastlink.open(
      {
        fastLinkURL: linkUrl,
        accessToken: token,
        params: {
          configName: 'Verification',
        },
        forceIframe: true,
        onSuccess: function () {},
        onError: function () {
          alerts.add('danger', errorMessage, true, true);
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onClose: function (data: any) {
          isModalOpened = false;
          isLoading = false;
          if (validResponseData(data)) {
            addAccount(data, token, username);
          }
        },
        onEvent: function () {},
      },
      'aeropay-fastlink-container'
    );
  };

  const closeModal = () => {
    window.fastlink.close();
    isModalOpened = false;
  };

  const closeTwilioModal = (e: CustomEvent<{success: boolean}>) => {
    isTwilioModalOpened = false;
    isLoading = false;
    if (e.detail.success) {
      createAccount();
    }
  };
</script>

<ConnectAccountButton {isLoading} onClick={handleClick} />

<Modal isOpened={isModalOpened} on:closeModal={closeModal} showHeader={false}>
  <div
    id="aeropay-fastlink-container"
    data-testid="aeropay-fastlink-container"
  />
</Modal>

<OtpVerificationModal
  isOpened={isTwilioModalOpened}
  on:closeVerification={closeTwilioModal}
  subscriptionId={$investor.subscription_id}
  phoneNumber={$investor.phone_number}
/>

<style>
  #aeropay-fastlink-container {
    margin-top: 0.5rem;
    height: 599px;
    overflow-y: scroll;
  }
</style>
