import { WebViewProps } from 'react-native-webview'

export type CallbackType = (data?: any) => void
export interface LayoutProps extends WebViewProps {
  handlers?: { [key: string]: any }
  videoId: string
  params?: string
  reference?: string
  language?: string
}

export const PlayerEvents = [
  'initialized',
  'controlschange',
  'fullscreenchange',
  'audioprocess',
  'canplay',
  'canplaythrough',
  'complete',
  'durationchange',
  'emptied',
  'ended',
  'loadeddata',
  'loadedmetadata',
  'pause',
  'play',
  'playing',
  'ratechange',
  'seeked',
  'seeking',
  'stalled',
  'suspend',
  'timeupdate',
  'volumechange',
] as const

export type PlayerEvent = (typeof PlayerEvents)[number]

export type VimeoRef = {
  play: () => void
  pause: () => void
  mute: () => void
  unmute: () => void
  seekTo: (seconds: number) => void
}
