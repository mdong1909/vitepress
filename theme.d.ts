// so that users can do `import DefaultTheme from 'vitepress/theme'`

import type { ComputedRef, DefineComponent, ShallowRef } from 'vue'
import type { EnhanceAppContext } from './dist/client/index.js'
import type { DefaultTheme } from './types/default-theme.js'

export type { DefaultTheme } from './types/default-theme.js'

declare const theme: {
  Layout: DefineComponent
  enhanceApp: (ctx: EnhanceAppContext) => void
}

export default theme

export declare const useLayout: () => {
  isHome: ComputedRef<boolean>

  sidebar: Readonly<ShallowRef<DefaultTheme.SidebarItem[]>>
  sidebarGroups: ComputedRef<DefaultTheme.SidebarItem[]>
  hasSidebar: ComputedRef<boolean>
  isSidebarEnabled: ComputedRef<boolean>

  hasAside: ComputedRef<boolean>
  leftAside: ComputedRef<boolean>

  /**
   * The outline headers of the current page.
   */
  headers: Readonly<ShallowRef<DefaultTheme.OutlineItem[]>>
  /**
   * Whether the current page has a local nav. Local nav is shown when the
   * "outline" is present in the page. However, note that the actual
   * local nav visibility depends on the screen width as well.
   */
  hasLocalNav: ComputedRef<boolean>
}

export interface Feature {
  icon?: DefaultTheme.FeatureIcon
  title: string
  details: string
  link?: string
  linkText?: string
  rel?: string
  target?: string
}

export interface Sponsor {
  name: string
  img: string
  url: string
}

export interface Sponsors {
  tier?: string
  size?: 'xmini' | 'mini' | 'small' | 'medium' | 'big'
  items: Sponsor[]
}

export declare const VPBadge: DefineComponent<{
  text?: string
  type?: 'info' | 'tip' | 'warning' | 'danger'
}>

export declare const VPButton: DefineComponent<{
  tag?: string
  size?: 'medium' | 'big'
  theme?: 'brand' | 'alt' | 'sponsor'
  text?: string
  href?: string
  target?: string
  rel?: string
}>

export declare const VPDocAsideSponsors: DefineComponent<{
  tier?: string
  size?: 'xmini' | 'mini' | 'small'
  data: Sponsors[] | Sponsor[]
}>

export declare const VPFeatures: DefineComponent<{
  features: Feature[]
}>

export declare const VPHomeContent: DefineComponent

export declare const VPHomeFeatures: DefineComponent

export declare const VPHomeHero: DefineComponent

export declare const VPHomeSponsors: DefineComponent<{
  message?: string
  actionText?: string
  actionLink?: string
  data: Sponsors[]
}>

export declare const VPImage: DefineComponent<{
  image: DefaultTheme.ThemeableImage
  alt?: string
}>

export declare const VPLink: DefineComponent<{
  tag?: string
  href?: string
  noIcon?: boolean
  target?: string
  rel?: string
}>

export declare const VPNavBarSearch: DefineComponent

export declare const VPSocialLink: DefineComponent<{
  icon: DefaultTheme.SocialLinkIcon
  link: string
  ariaLabel?: string
  me: boolean
}>

export declare const VPSocialLinks: DefineComponent<{
  links: DefaultTheme.SocialLink[]
  me?: boolean
}>

export declare const VPSponsors: DefineComponent<{
  mode?: 'normal' | 'aside'
  tier?: string
  size?: 'xmini' | 'mini' | 'small' | 'medium' | 'big'
  data: Sponsors[] | Sponsor[]
}>

export declare const VPTeamMembers: DefineComponent<{
  size?: 'small' | 'medium'
  members: DefaultTheme.TeamMember[]
}>

export declare const VPTeamPage: DefineComponent

export declare const VPTeamPageSection: DefineComponent

export declare const VPTeamPageTitle: DefineComponent
