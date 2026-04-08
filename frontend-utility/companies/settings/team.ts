import type {Associate} from 'Store/companiesStore';
import {currentCompany} from 'Store/companiesStore';
import {sortString} from 'Components/Common/DataTable/utility';
import {associatesStore} from 'Store/engage/issuer/CompanyAssociatesStore';
import {get} from 'svelte/store';
import type {Sorting} from 'Store/common/tablesStore';

export const resendEmail = async (associate: Associate) => {
  await associatesStore.resendEmail(associate.id);
};

export const deleteAssociate = async (associate: Associate) => {
  const confirmationMessage = `Are you sure you would like to remove ${
    associate.fullName
  } as an associate of ${get(currentCompany).name}?`;

  if (confirm(confirmationMessage)) {
    await associatesStore.deleteAssociate(associate.id);
  }
};

export const onSortString = (event: Sorting) => {
  event.detail.rows = sortString(
    event.detail.rows,
    event.detail.dir,
    event.detail.key
  );
};
