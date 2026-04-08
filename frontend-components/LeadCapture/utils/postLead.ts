type LeadFormData = {
  email: string;
  name: string;
  phone: string;
};

export type EmailService = 'klaviyo';

export const postLeadToKlaviyo =
  (klaviyoPublicKey: string, klaviyoListId: string) =>
  async (formData: LeadFormData) =>
    fetch(
      `https://a.klaviyo.com/client/subscriptions?company_id=${klaviyoPublicKey}`,
      {
        method: 'POST',
        headers: {
          accept: 'application/vnd.api+json',
          revision: '2025-04-15',
          'content-type': 'application/vnd.api+json',
        },
        body: JSON.stringify({
          data: {
            type: 'subscription',
            attributes: {
              profile: {
                data: {
                  type: 'profile',
                  attributes: {
                    subscriptions: {
                      email: {
                        marketing: {
                          consent: 'SUBSCRIBED',
                          consented_at: new Date().toISOString(),
                        },
                      },
                      sms: {
                        marketing: {
                          consent: 'SUBSCRIBED',
                          consented_at: new Date().toISOString(),
                        },
                      },
                    },
                    email: formData.email,
                    ...(formData.phone && {phone_number: formData.phone}),
                    first_name: formData.name.split(' ')[0],
                    ...(formData.name.split(' ')[1] && {
                      last_name: formData.name.split(' ')[1],
                    }),
                  },
                },
              },
            },
            relationships: {
              list: {
                data: {
                  type: 'list',
                  id: klaviyoListId,
                },
              },
            },
          },
        }),
      }
    ).then(response => {
      if (response.ok) {
        return;
      }
      throw new Error('Something went wrong');
    });

export const getPostLead = (type: EmailService, {key, listId}) => {
  if (type === 'klaviyo') {
    return postLeadToKlaviyo(key, listId);
  }

  return async () => {};
};
