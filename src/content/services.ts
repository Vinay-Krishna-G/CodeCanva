export interface Service {
  num: string;
  name: string;
  body: string;
}

export const services: Service[] = [
  {
    num: '01',
    name: 'Web Design & Development',
    body: 'Custom websites built from scratch — fast, responsive, and conversion-focused. No templates. No shortcuts. Every pixel designed to represent your brand with clarity.',
  },
  {
    num: '02',
    name: 'Brand Identity',
    body: 'Logo, typography, colour palette, and brand guidelines. We create visual identities that are distinctive, consistent, and built to last across every touchpoint.',
  },
  {
    num: '03',
    name: 'AI Integration',
    body: 'Practical AI tools embedded into your website or workflow — from intelligent chat to content automation. We make AI work for your business, not the other way around.',
  },
  {
    num: '04',
    name: 'Strategy & Consulting',
    body: 'Not sure where to start? We audit your current digital presence, identify gaps, and map a clear path from where you are to where you want to be.',
  },
];

export default services;
