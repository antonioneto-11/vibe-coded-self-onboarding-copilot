import type {DealKind} from 'Utility/dashboard/transactionCard';

export type ModalContent = {
  title: string;
  header: {
    title: string;
    description: string;
  };
  body: {
    title: string;
    description: string[];
  }[];
};

const defaultModalContent: ModalContent = {
  title: 'Acceptance Details',
  header: {
    title: 'Investor acceptance process',
    description:
      'Now that you have successfully signed and funded your investment, there is no further action required from you. We have listed down the various steps required below in order for your investment can be accepted and your securities can be issued.',
  },
  body: [
    {
      title: 'Issuer Reviews Your Investment',
      description: [
        `
        The next step in the subscription process is for the company to review and accept your investment. Timelines for this will vary from the same day to a few weeks.
        `,
      ],
    },
    {
      title: 'Securities Uploaded to Your Account',
      description: [
        `
        Once your investment has been accepted, generally the next step is for the securities to be uploaded to your account.
        You should see them in your account within a few weeks. If you are wondering, you can <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360056419592-How-do-I-get-in-touch-with-the-company-I-invested-in">get in touch with the issuer</a> in order to get a timeline for this process for your deal.
        `,
      ],
    },
    {
      title: 'Investment Acceptance Process Complete',
      description: [
        `
          Once your investment has been accepted and your securities have been issued, the investment process is complete.
          If you would like more information about your funding status click <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360052244172-Different-Funding-States-on-DealMaker">here</a>.
        `,
      ],
    },
  ],
};

const regCfModalContent: ModalContent = {
  title: 'Acceptance Details',
  header: {
    title: 'Investor acceptance process',
    description:
      'Now that you have successfully signed and funded your investment, there is no further action required from you. The next step in the subscription process is for the company to review and accept your investment and issue your securities. We have listed down the various steps required in order for that to happen below.',
  },
  body: [
    {
      title: 'Funds Held In Escrow and Rolling Closes',
      description: [
        `
        The SEC requires a broker to hold your funds in escrow for a period of time before the investment can be finalized.
        To facilitate this, "rolling closes" are performed monthly, and during each month the funds are held in escrow with an independent third-party.
        Timelines for the next rolling close will vary - at that time, your agreement will be countersigned, your funds received, and shares issued.
        `,
      ],
    },
    {
      title: 'Securities Uploaded to Your Account',
      description: [
        `
        Generally, the securities will be uploaded to your account, so you will see them within a few weeks.
        If you are wondering, <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360056419592-How-do-I-get-in-touch-with-the-company-I-invested-in">you can get in touch with the issuer</a> in order to get a timeline for this process for your deal.
        `,
      ],
    },
    {
      title: 'Investment Acceptance Process Complete',
      description: [
        `
          Once your investment has been accepted and your securities have been issued, the investment process is complete.
          If you like more information about your funding status click <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360052244172-Different-Funding-States-on-DealMaker">here</a>.
          For more information about “rolling closes” click <a class="font-weight-bold" target="_blank" href="https://www.sec.gov/divisions/marketreg/tmcompliance/cfportal-faqs">here</a> and visit Question 304.3.
        `,
      ],
    },
  ],
};

const regd506cModal = {
  title: 'Acceptance Details',
  header: {
    title: 'Investor acceptance process',
    description:
      'Now that you have successfully signed and funded your investment, there are a few steps remaining until the investment process is complete. We have listed down these various steps required below so that your investment can be accepted and your securities can be issued.',
  },
  body: [
    {
      title: 'Verifier Reviews Accredited Investor Verification Documents',
      description: [
        `
        Given that this is a Reg D 506(c) offering, a verifier must review and approve your accredited investor verification 
        documents to ensure that you are an accredited investor. If the documents you uploaded are accepted, there is no 
        further action required from you. If the documents you uploaded are not accepted, you will receive an email 
        requesting you to upload new documents so that your accreditation status can be verified. The verification process 
        typically takes 5-7 business days. For more information on the accreditation verification process, click <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360061529191-Why-am-I-required-to-verify-my-accredited-status-for-a-506-c">here</a> 
        `,
      ],
    },
    {
      title: 'Issuer Reviews Your Investment',
      description: [
        `
        After your accreditation status has been verified, the next step is for the company to review and accept your
        investment. Timelines for this will vary from the same day to a few weeks.
        `,
      ],
    },
    {
      title: 'Securities Uploaded to Your Account',
      description: [
        `
          Once your investment has been accepted, generally the next step is for the securities to be uploaded to your account. 
          You should see them in your account within a few weeks. If you are wondering, you can <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360056419592-How-do-I-get-in-touch-with-the-company-I-invested-in">get in touch with the issuer</a> in order to get a timeline for this process for your deal.
        `,
      ],
    },
    {
      title: 'Investment Acceptance Process Complete',
      description: [
        `
          Once your investment has been accepted and your securities have been issued, the investment process is complete. If
          you would like more information about your funding status click <a class="font-weight-bold" target="_blank" href="https://support.dealmaker.tech/hc/en-us/articles/360052244172-Different-Funding-States-on-DealMaker">here</a> 
        `,
      ],
    },
  ],
};

type KindModalContent = {
  [key in DealKind]?: ModalContent;
};

const modalContentByKind: KindModalContent = Object.freeze({
  reg_cf: regCfModalContent,
  reg_d_506_c: regd506cModal,
});

export function getModalContent(kind: DealKind): ModalContent {
  return modalContentByKind[kind] || defaultModalContent;
}
