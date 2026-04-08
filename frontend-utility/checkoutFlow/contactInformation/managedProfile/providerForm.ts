import {entity} from 'Store/ibex/checkouts/profileStore';
import type {Provider} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';
import {providerData} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';

/**
 * Updates the form fields based on the selected provider.
 * If the selected provider is 'OTHER' or not provided, it resets the fields.
 * Otherwise, it sets the fields with the data of the selected provider.
 * After updating the fields, it updates the entity with the provider data.
 *
 * @param {Object} setters - An object containing the setField function.
 * @param {Provider} provider - The selected provider.
 */
export const updateForm = (
  setters: {
    setField?: Function;
  },
  provider: Provider
): void => {
  const {setField} = setters;

  if (setField) {
    Object.keys(providerData[provider]).forEach(k => {
      setField(`provider.${k}`, providerData[provider][k]);
    });
  }

  entity.update(entity => {
    return {
      ...entity,
      ...providerData[provider],
    };
  });
};
