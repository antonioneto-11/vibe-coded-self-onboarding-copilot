export type HomeCardResponse = {
  kickText: string;
  title: string;
  content: string;
  link: string;
  openInNewTab: boolean;
  visibility: string[];
  kind: 'generic' | 'banner';
  bannerUrl: string;
  linkLabel: string;
  secondaryLink: string;
  secondaryLinkLabel: string;
};
