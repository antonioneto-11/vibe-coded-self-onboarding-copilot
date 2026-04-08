<script lang="ts">
  import {investorTransactionsStore} from 'Store/InvestorDashboardStore';
  import {alerts} from 'Store/globalStore';

  import type {Transaction} from 'Store/InvestorDashboardStore';

  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import CheckIcon from '../icons/CheckIcon.svelte';
  import Vector from '../icons/Vector.svelte';
  import {inIframe} from 'Store/iframeStore';

  export let transaction: Transaction;

  const onClick = async () => {
    try {
      await investorTransactionsStore.dismissTransaction(transaction);
      alerts.add('success', 'Transaction was dismissed');
    } catch (error) {
      alerts.add('danger', error);
    }
  };

  const companyPortalOnClick = () => {
    window.open(`/companies/${transaction.companyId}/portal`);
  };

  const hasCompanyPortalFlag = transaction.showCompanyPortal;

  const clickHandler = hasCompanyPortalFlag ? companyPortalOnClick : onClick;
  let actionBtnTxt = hasCompanyPortalFlag ? 'Company Portal' : 'Dismiss';
  actionBtnTxt =
    (hasCompanyPortalFlag && !transaction.showCompanyPortal) || $inIframe
      ? null
      : actionBtnTxt;

  const title = 'Your purchase is complete';
  const desc = hasCompanyPortalFlag
    ? "See the company's portal for the latest updates"
    : 'Stay tuned for any further communications from the issuer';
  const mobileDesc = hasCompanyPortalFlag
    ? 'This purchase is complete'
    : 'Stay tuned for further communications';
</script>

<ActiveStateBox
  {title}
  mobileTitle="Complete"
  description={desc}
  mobileDescription={mobileDesc}
  buttonText={actionBtnTxt}
  buttonOnClick={clickHandler}
  large={true}
  showVector={transaction.showCompanyPortal}
>
  <CheckIcon slot="stateIcon" />
  <Vector slot="vector" />
</ActiveStateBox>
