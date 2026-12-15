export type Language = 'ar' | 'en';

interface Tech {
  name: string;
  desc: string;
}

interface Challenge {
  problem: string;
  solution: string;
}

export interface ProjectInfo {
  title: string;
  type: string;
  hasDb: boolean;
  dbTitle: string;
  dbDesc: string;
  overview: string;
  techStack: Tech[];
  features: string[];
  challenges: Challenge[];
}

interface ProjItem {
  alt: string;
  tag1: string;
  tag2: string;
  title: string;
  desc: string;
}

interface ContactInfo {
  label: string;
  value: string;
}

interface JourneyStep {
  title: string;
  desc: string;
}

interface SkillGroup {
  title: string;
  sub: string;
}

export interface LangText {
  title: string;
  desc: string;
  langAria: string;
  burgerAria: string;
  logoName: string;
  logoAria: string;
  nav: string[];
  heroKickerPhrases: string[];
  heroTitle: string;
  heroBio: string;
  heroPrimary: string;
  heroGhost: string;
  photoAlt: string;
  statProjectsLbl: string;
  statTechLbl: string;
  statResponsiveLbl: string;
  workTag: string;
  workTitle: string;
  workSub: string;
  workFilters: { all: string; apps: string; edu: string; commerce: string };
  projects: ProjItem[];
  workMore: string;
  previewHint: string;
  previewImgBtn: string;
  previewAriaPrefix: string;
  previewVideoHint: string;
  lbVisit: string;
  lbCloseAria: string;
  lbPrevAria: string;
  lbNextAria: string;
  pdVisitText: string;
  pdCloseAria: string;
  pdDoneBtn: string;
  pdSecOverview: string;
  pdSecTech: string;
  pdSecFeatures: string;
  pdSecChallenges: string;
  pdSecDatabase: string;
  pdDbYesBadge: string;
  pdDbNoBadge: string;
  servicesTag: string;
  servicesTitle: string;
  servicesSub: string;
  services: JourneyStep[];
  skillsTag: string;
  skillsTitle: string;
  skillsSub: string;
  stackDomains: SkillGroup[];
  contactTag: string;
  contactTitle: string;
  contactSub: string;
  contactItems: ContactInfo[];
  socialAria: string[];
  formTitle: string;
  formSub: string;
  fNameLabel: string;
  fNamePh: string;
  fPhoneLabel: string;
  fPhonePh: string;
  fMsgLabel: string;
  fMsgPh: string;
  formSubmit: string;
  formNote: string;
  successTitle: string;
  successDesc: string;
  formResetBtn: string;
  footerNav: string[];
  copyLeft: string;
  toTopAria: string;
  pwaRegionAria: string;
  pwaTitle: string;
  pwaSub: string;
  pwaInstallBtn: string;
  pwaDismissAria: string;
  pwaModalTitle: string;
  pwaModalStepsIOS: string[];
  pwaModalStepsBrowser: string[];
  pwaModalDone: string;
  pwaModalClose: string;
  offlineText: string;
}
