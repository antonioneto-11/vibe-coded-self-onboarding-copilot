import type {PublicInfo} from 'Store/engageStore';

export function recallInvestNowSetting(companyPublicInfo: PublicInfo) {
  if (companyPublicInfo.activeDeal) {
    return companyPublicInfo.activeDeal;
  } else if (companyPublicInfo.customInvestUrl) {
    return 'customLink';
  } else {
    return 'none';
  }
}
