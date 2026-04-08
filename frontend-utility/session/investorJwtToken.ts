import type {UserDetails} from 'Types/session/userDetails';

export default class InvestorJwtToken {
  url: URL;
  token: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parsedToken: any;

  constructor(url: URL) {
    this.url = url;
    this.token = this.getToken();
    this.parsedToken = this.parseToken();
  }

  getToken() {
    return this.url.searchParams.get('token');
  }

  parseToken() {
    const base64Url = this.token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map(c => {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );

    return JSON.parse(jsonPayload);
  }

  getUserDetails(): UserDetails {
    const parsedToken = this.parsedToken;
    return {
      phoneLast4: parsedToken['phone_last_4'],
      validPhone: parsedToken['valid_phone'],
      guest: parsedToken['new_user?'],
      newInvestor: parsedToken['new_investor?'],
      token: this.token,
      email: parsedToken['email'],
      signInUrl: parsedToken['url'],
      invitationUrl: null,
      tags: null,
      investor_id: parsedToken['investor_id'],
      deal_id: parsedToken['deal_id'],
    };
  }
}
