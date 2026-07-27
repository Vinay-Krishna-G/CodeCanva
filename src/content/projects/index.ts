import { CaseStudyData } from './types';
import { payatom } from './payatom';
import { maisonElara } from './maison-elara';
import { lumiereJewels } from './lumiere-jewels';
import { nexusCentre } from './nexus-centre';
import { formStudio } from './form-studio';

export * from './types';

export const allCaseStudies: CaseStudyData[] = [
  payatom,
  maisonElara,
  lumiereJewels,
  nexusCentre,
  formStudio,
];

export function getCaseStudyBySlug(slug: string): CaseStudyData | undefined {
  return allCaseStudies.find((item) => item.slug === slug);
}
