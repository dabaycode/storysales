import { UserPlan } from './types';

// @ts-ignore
export enum AppFeatures {
  CREATE_STORIES = 'CREATE_STORIES',
  CREATE_ONBOARDING = 'CREATE_ONBOARDING',
  PUBLISH_STORIES = 'PUBLISH_STORIES',
  BASE_ANALITICS = 'BASE_ANALITICS',
  EXTENDED_ANALITICS = 'EXTENDED_ANALITICS',
  DEFAULT_LOCALIZATION = 'DEFAULT_LOCALIZATION',
  ALL_LOCALIZATIONS = 'ALL_LOCALIZATIONS',
  BASE_WIDGETS = 'BASE_WIDGETS',
  INTERACTIVE_WIDGETS = 'INTERACTIVE_WIDGETS',
  DESIGN_EDITOR_MODE = 'DESIGN_EDITOR_MODE',
  LOGIC_EDITOR_MODE = 'LOGIC_EDITOR_MODE',
  TEMPLATES = 'TEMPLATES',
  COLLABORATORS = 'COLLABORATORS'
}

export const AccesibleFeaturesByPlan = {
  [UserPlan.FREE]: {
    [AppFeatures.CREATE_STORIES]: false,
    [AppFeatures.CREATE_ONBOARDING]: false,
    [AppFeatures.BASE_ANALITICS]: true,
    [AppFeatures.PUBLISH_STORIES]: false,
    [AppFeatures.EXTENDED_ANALITICS]: false,
    [AppFeatures.DEFAULT_LOCALIZATION]: true,
    [AppFeatures.ALL_LOCALIZATIONS]: false,
    [AppFeatures.BASE_WIDGETS]: false,
    [AppFeatures.INTERACTIVE_WIDGETS]: false,
    [AppFeatures.DESIGN_EDITOR_MODE]: false,
    [AppFeatures.LOGIC_EDITOR_MODE]: false,
    [AppFeatures.TEMPLATES]: false,
    [AppFeatures.COLLABORATORS]: false
  },
  [UserPlan.INDIE]: {
    [AppFeatures.CREATE_STORIES]: true,
    [AppFeatures.CREATE_ONBOARDING]: false,
    [AppFeatures.BASE_ANALITICS]: true,
    [AppFeatures.PUBLISH_STORIES]: true,
    [AppFeatures.EXTENDED_ANALITICS]: false,
    [AppFeatures.DEFAULT_LOCALIZATION]: true,
    [AppFeatures.ALL_LOCALIZATIONS]: false,
    [AppFeatures.BASE_WIDGETS]: true,
    [AppFeatures.INTERACTIVE_WIDGETS]: false,
    [AppFeatures.DESIGN_EDITOR_MODE]: true,
    [AppFeatures.LOGIC_EDITOR_MODE]: false,
    [AppFeatures.TEMPLATES]: true,
    [AppFeatures.COLLABORATORS]: false
  },
  [UserPlan.STARTUP]: {
    [AppFeatures.CREATE_STORIES]: true,
    [AppFeatures.CREATE_ONBOARDING]: true,
    [AppFeatures.BASE_ANALITICS]: true,
    [AppFeatures.PUBLISH_STORIES]: true,
    [AppFeatures.EXTENDED_ANALITICS]: true,
    [AppFeatures.DEFAULT_LOCALIZATION]: true,
    [AppFeatures.ALL_LOCALIZATIONS]: true,
    [AppFeatures.BASE_WIDGETS]: true,
    [AppFeatures.INTERACTIVE_WIDGETS]: true,
    [AppFeatures.DESIGN_EDITOR_MODE]: true,
    [AppFeatures.LOGIC_EDITOR_MODE]: true,
    [AppFeatures.TEMPLATES]: true,
    [AppFeatures.COLLABORATORS]: true
  },
  [UserPlan.BUSINESS]: {
    [AppFeatures.CREATE_STORIES]: true,
    [AppFeatures.CREATE_ONBOARDING]: true,
    [AppFeatures.BASE_ANALITICS]: true,
    [AppFeatures.PUBLISH_STORIES]: true,
    [AppFeatures.EXTENDED_ANALITICS]: true,
    [AppFeatures.DEFAULT_LOCALIZATION]: true,
    [AppFeatures.ALL_LOCALIZATIONS]: true,
    [AppFeatures.BASE_WIDGETS]: true,
    [AppFeatures.INTERACTIVE_WIDGETS]: true,
    [AppFeatures.DESIGN_EDITOR_MODE]: true,
    [AppFeatures.LOGIC_EDITOR_MODE]: true,
    [AppFeatures.TEMPLATES]: true,
    [AppFeatures.COLLABORATORS]: true
  }
};
