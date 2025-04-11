import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react'
import { WebView } from 'react-native-webview'

import template from './template'
import { LayoutProps, PlayerEvents, VimeoRef } from './types'

export const Vimeo: React.FC<LayoutProps> = forwardRef<VimeoRef, LayoutProps>(
  (
    {
      handlers: handlersArr,
      videoId,
      params,
      reference,
      language,
      ...otherProps
    },
    ref,
  ) => {
    const webRef = useRef<any>()
    const url: string = params
      ? `https://player.vimeo.com/video/${videoId}?${params}`
      : `https://player.vimeo.com/video/${videoId}`

    const autoPlay = params?.includes('autoplay=1')

    const handlers: any = {}

    const registerHandlers = useCallback(() => {
      PlayerEvents.forEach((name) => {
        if (handlersArr) handlers[name] = handlersArr[name]
      })
    }, [handlers, handlersArr])

    registerHandlers()

    useImperativeHandle(ref, () => ({
      play: () => sendCommand('play'),
      pause: () => sendCommand('pause'),
      mute: () => sendCommand('mute'),
      unmute: () => sendCommand('unmute'),
      seekTo: (value: Number) => sendCommand('seekTo', value),
    }))

    const sendCommand = (command: string, value?: any) => {
      webRef.current?.injectJavaScript(
        `window.postMessage('${JSON.stringify({ command, value })}');`,
      )
    }

    const onBridgeMessage = useCallback(
      (event: any) => {
        const payload: { name: string; data: any } = JSON.parse(
          event.nativeEvent.data,
        )
        let bridgeMessageHandler = handlers[payload?.name]
        if (bridgeMessageHandler) bridgeMessageHandler(payload?.data)
      },
      [handlers],
    )

    return (
      <WebView
        allowsFullscreenVideo={true}
        source={{
          uri: url,
          headers: { Referer: reference, 'Accept-Language': language },
        }}
        javaScriptEnabled={true}
        ref={webRef as any}
        onMessage={onBridgeMessage}
        scrollEnabled={false}
        injectedJavaScript={template(url)}
        mediaPlaybackRequiresUserAction={!autoPlay}
        {...otherProps}
      />
    )
  },
)
