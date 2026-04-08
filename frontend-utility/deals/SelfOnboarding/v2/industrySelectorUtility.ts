import GICS from 'gics';

export type Item = {
  code: string;
  name: string;
};

export const MAX_INDUSTRIES_NUMBER = 3;

export const matchesSearch = (item: Item, searchString: string): boolean => {
  return item.name.toLowerCase().includes(searchString.toLowerCase());
};

export const getIndustriesAndSubIndustries = (industryGroup: Item): Item[] => {
  const industriesAndSubIndustries = [];
  const industries = new GICS(industryGroup.code).children;

  industries.forEach(industry => {
    industriesAndSubIndustries.push(industry);

    new GICS(industry.code).children.forEach(subIndustry => {
      industriesAndSubIndustries.push(subIndustry);
    });
  });

  return industriesAndSubIndustries;
};

export const getSelectedNameByCode = (code: string): string => {
  const gics = new GICS(code);

  return gics.level(4) ? gics.level(4).name : gics.level(3).name;
};
