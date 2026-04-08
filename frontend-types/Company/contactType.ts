import type {GroupedFilter} from 'Store/common/AdvancedFiltersStore';
import type {Badged} from 'Types/common/badgedType';

export type Contact = {
  id?: number;
  name?: string;
  email?: string;
  status?: Array<Badged>;
  tags?: Array<Badged>;
  reservationCampaign?: Array<Badged>;
  reservationAmount?: number;
  reservationStatus?: Array<Badged>;
  utm?: Array<Badged>;
  utmSource?: Badged;
  utmMedium?: Badged;
  utmContent?: Badged;
  utmTerm?: Badged;
  utmCustom?: Badged;
  utmFullString?: string;
  dateReserved?: string;
  dateReservedUpdated?: string;
  addedToOffering?: Array<Badged>;
  dateAdded?: string;
  country?: string;
};

export type ContactTableResponse = {
  reservations: Array<Contact>;
  total: number;
};

export type ReservationIdsResponse = {
  reservationsIds: number[];
};

export type ContactTableParams = {
  page?: number;
  perPage?: number;
  sortOrder?: string;
  sortField?: string;
  filters?: GroupedFilter[];
};
