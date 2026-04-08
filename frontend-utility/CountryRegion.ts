import type {Writable} from 'svelte/store';
import {get, writable} from 'svelte/store';
import {isEmbedded} from 'Store/embedded/embeddedFlowStore';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export type CountryData = [string, string, Region[]];

export type Country = {
  country: string;
  code: string;
  hasRegions: boolean;
};

export type Region = {
  region: string;
  code: string;
};

export type CountryRegionNames = {
  countryName: string;
  regionName: string;
};

export const countriesStore: Writable<CountryData[]> = writable([]);

const fullCountryList = async (): Promise<CountryData[]> => {
  if (get(isEmbedded)) {
    const data = await api.getJson<CountryData[]>(
      ApiTarget.Controller,
      'country_states/full_array'
    );
    countriesStore.set(data);
    return data;
  } else {
    const response = await fetch('/country_states/full_array');
    const data = await response.json();
    countriesStore.set(data);
    return data;
  }
};

export const getCountries = async (): Promise<Country[]> => {
  const countries = get(countriesStore);
  const allCountries =
    countries.length === 0 ? await fullCountryList() : countries;
  return allCountries.map(([country, code, regions]: CountryData) => ({
    country,
    code,
    hasRegions: regions.length > 1,
  }));
};

export const getRegions = async (countryCode: string): Promise<Region[]> => {
  const countries = get(countriesStore);
  const allCountries =
    countries.length === 0 ? await fullCountryList() : countries;
  const regions =
    allCountries.find(([, code]: CountryData) => countryCode === code)?.[2] ??
    [];

  return regions.map(region => ({
    region: region[0],
    code: region[1],
  }));
};

export const getCountryRegionNames = async (
  countryCode: string,
  regionCode: string
): Promise<CountryRegionNames> => {
  const countries = get(countriesStore);
  const allCountries =
    countries.length === 0 ? await fullCountryList() : countries;
  const country = allCountries.find(
    ([, code]: CountryData) => code === countryCode
  );
  const region = country?.[2]?.find(region => region[1] === regionCode);

  return {
    countryName: country?.[0],
    regionName: region?.[0],
  };
};
