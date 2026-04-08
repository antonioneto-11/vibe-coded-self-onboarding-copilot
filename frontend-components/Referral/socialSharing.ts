export type SocialPlatform = 'twitter' | 'linkedin' | 'email';

export type SocialSharingConfig = {
  [K in SocialPlatform]: {
    name: string;
    baseUrl: string;
    params: K extends 'email'
      ? {subject: string; body: string}
      : K extends 'twitter'
        ? {text: string; url: string}
        : {url: string};
    method: 'open' | 'redirect';
  };
};

export const socialSharingConfig: SocialSharingConfig = {
  twitter: {
    name: 'Twitter',
    baseUrl: 'https://twitter.com/intent/tweet',
    params: {
      text: 'Check out this investment opportunity!',
      url: '',
    },
    method: 'open',
  },
  linkedin: {
    name: 'LinkedIn',
    baseUrl: 'https://www.linkedin.com/sharing/share-offsite/',
    params: {
      url: '',
    },
    method: 'open',
  },
  email: {
    name: 'Email',
    baseUrl: 'mailto:',
    params: {
      subject: 'Investment Opportunity',
      body: 'Check out this investment opportunity: ',
    },
    method: 'redirect',
  },
};

export const shareToSocial = (platform: SocialPlatform, url: string): void => {
  const config = socialSharingConfig[platform];

  let shareUrl: string;

  if (platform === 'email') {
    const emailConfig = socialSharingConfig.email;
    const subject = encodeURIComponent(emailConfig.params.subject);
    const body = encodeURIComponent(`${emailConfig.params.body}${url}`);
    shareUrl = `${emailConfig.baseUrl}?subject=${subject}&body=${body}`;
  } else {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(config.params)) {
      if (key === 'url') {
        params.append(key, url);
      } else {
        params.append(key, value);
      }
    }
    shareUrl = `${config.baseUrl}?${params.toString()}`;
  }

  if (config.method === 'open') {
    globalThis.open(shareUrl, '_blank');
  } else {
    globalThis.location.href = shareUrl;
  }
};

export const getSocialPlatforms = (): SocialPlatform[] => {
  return Object.keys(socialSharingConfig) as SocialPlatform[];
};

export const getSocialPlatformConfig = (platform: SocialPlatform) => {
  return socialSharingConfig[platform];
};
