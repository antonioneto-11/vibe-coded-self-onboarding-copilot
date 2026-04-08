export type Stat = {
  sent: StatItem;
  opened: StatItem;
  clicked: StatItem;
  bounced: StatItem;
  ctr: StatItem;
};

type StatItem = {
  mainText: string;
  mainCount: string;
  subCount?: string;
};
