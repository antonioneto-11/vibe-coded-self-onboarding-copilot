import {mountFacebookTag} from './mountFacebookTag';
import {mountGoogleTag} from './mountGoogleTag';
import {mountHightouch} from './mountHightouch';
import {mountLinkedInTag} from './mountLinkedInTag';
import type {AnalyticsTag} from 'Utility/investorFlow/entity';

export enum Provider {
  GTM = 'gtm',
  FACEBOOK = 'facebook',
  LINKEDIN = 'linkedin',
  HIGHTOUCH = 'hightouch',
}

const mapTags = {
  gtm: mountGoogleTag,
  facebook: mountFacebookTag,
  linkedin: mountLinkedInTag,
};

const mountTag = (tag: AnalyticsTag) => {
  if (tag.provider === Provider.HIGHTOUCH) {
    if (!tag.external_tracking_id || !tag.analytics_domain) return;
    mountHightouch(
      tag.external_tracking_id,
      tag.analytics_domain,
      tag.api_domain
    );
    return;
  }

  const mount = mapTags[tag.provider];
  if (mount && tag.external_tracking_id) {
    if (tag.provider === Provider.GTM && tag.analytics_domain) {
      mount(tag.external_tracking_id, tag.analytics_domain);
    } else {
      mount(tag.external_tracking_id);
    }
  }
};

export const mountTags = (tags: AnalyticsTag[]) => {
  tags.forEach(mountTag);
};
