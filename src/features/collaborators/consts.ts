import { CollabaratorRole } from './types';

export enum AppCollaborationFeatures {
  CREATE_STORIES = 'CREATE_STORIES',
  CREATE_ONBOARDING = 'CREATE_ONBOARDING',
  PUBLISH_STORIES = 'PUBLISH_STORIES',
  ARCHIVE_APP = 'ARCHIVE_APP',
  REMOVE_STORIES = 'REMOVE_STORIES',
  INVITE_COLLABORATORS = 'INVITE_COLLABORATORS',
  REMOVE_COLLABORATORS = 'REMOVE_COLLABORATORS',
  EDIT_COLLABORATORS = 'EDIT_COLLABORATORS',
  DELETE_GROUP = 'DELETE_GROUP'
}

export const AccesibleFeaturesByCollaboratorRole = {
  [CollabaratorRole.OWNER]: {
    [AppCollaborationFeatures.CREATE_STORIES]: true,
    [AppCollaborationFeatures.CREATE_ONBOARDING]: true,
    [AppCollaborationFeatures.PUBLISH_STORIES]: true,
    [AppCollaborationFeatures.ARCHIVE_APP]: true,
    [AppCollaborationFeatures.REMOVE_STORIES]: true,
    [AppCollaborationFeatures.INVITE_COLLABORATORS]: true,
    [AppCollaborationFeatures.REMOVE_COLLABORATORS]: true,
    [AppCollaborationFeatures.EDIT_COLLABORATORS]: true,
    [AppCollaborationFeatures.DELETE_GROUP]: true
  },
  [CollabaratorRole.ADMIN]: {
    [AppCollaborationFeatures.CREATE_STORIES]: true,
    [AppCollaborationFeatures.CREATE_ONBOARDING]: true,
    [AppCollaborationFeatures.PUBLISH_STORIES]: true,
    [AppCollaborationFeatures.ARCHIVE_APP]: false,
    [AppCollaborationFeatures.REMOVE_STORIES]: true,
    [AppCollaborationFeatures.INVITE_COLLABORATORS]: true,
    [AppCollaborationFeatures.REMOVE_COLLABORATORS]: false,
    [AppCollaborationFeatures.EDIT_COLLABORATORS]: false,
    [AppCollaborationFeatures.DELETE_GROUP]: true
  },
  [CollabaratorRole.MEMBER]: {
    [AppCollaborationFeatures.CREATE_STORIES]: true,
    [AppCollaborationFeatures.CREATE_ONBOARDING]: true,
    [AppCollaborationFeatures.PUBLISH_STORIES]: true,
    [AppCollaborationFeatures.ARCHIVE_APP]: false,
    [AppCollaborationFeatures.REMOVE_STORIES]: false,
    [AppCollaborationFeatures.INVITE_COLLABORATORS]: false,
    [AppCollaborationFeatures.REMOVE_COLLABORATORS]: false,
    [AppCollaborationFeatures.EDIT_COLLABORATORS]: false,
    [AppCollaborationFeatures.DELETE_GROUP]: false
  }
};
