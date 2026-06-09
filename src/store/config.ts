import { defineStore } from 'pinia'
import siteData from '@/config/site.json'
import profileData from '@/config/profile.json'
import socialData from '@/config/social.json'

export const APP_CONFIG = {
  site: siteData,
  profile: profileData,
  social: socialData
}

export const useConfigStore = defineStore('config', {
  state: () => ({}),
  actions: {}
})
