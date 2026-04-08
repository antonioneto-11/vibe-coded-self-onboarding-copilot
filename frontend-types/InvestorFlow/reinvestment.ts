export type ReinvestmentInfo = {
  showReinvestFlow: boolean;
  previousInvestment: {
    firstName: string;
    totalInvestmentAmount: number;
    totalNumberOfSecurities: number;
  };
};
