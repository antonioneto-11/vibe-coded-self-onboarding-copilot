import * as yup from 'yup';

const domainUrl = /^([a-z0-9]+(-[a-z0-9]+)*)\.[a-z]{2,}$/;
const subdomainRegex =
  /^(?![-.])[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*[a-zA-Z0-9](?<![-.])$/;

export const validationSchema = yup.object().shape({
  domain: yup
    .string()
    .matches(domainUrl, 'Domain is not valid')
    .required()
    .label('Domain'),
  subdomain: yup
    .string()
    .matches(subdomainRegex, 'Subdomain is not valid')
    .required()
    .label('Subdomain'),
});
