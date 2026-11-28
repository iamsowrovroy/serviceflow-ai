import { useEffect, useRef } from 'react'

interface GoogleSignInButtonProps {
  clientId: string
  onCredential: (credential: string) => void
}

export default function GoogleSignInButton({ clientId, onCredential }: GoogleSignInButtonProps) {
  const container = useRef<HTMLDivElement>(null)
  const callback = useRef(onCredential)

  useEffect(() => {
    callback.current = onCredential
  }, [onCredential])

  useEffect(() => {
    let cancelled = false
    const renderButton = () => {
      const google = window.google
      const parent = container.current
      if (cancelled || !google || !parent) return
      google.accounts.id.initialize({
        client_id: clientId,
        callback: ({ credential }) => callback.current(credential),
      })
      parent.replaceChildren()
      google.accounts.id.renderButton(parent, {
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: 'continue_with',
        width: Math.min(parent.clientWidth || 360, 360),
      })
    }

    let script = document.querySelector<HTMLScriptElement>('script[data-serviceflow-google]')
    if (window.google) {
      renderButton()
    } else {
      if (!script) {
        script = document.createElement('script')
        script.src = 'https://accounts.google.com/gsi/client'
        script.async = true
        script.defer = true
        script.dataset.serviceflowGoogle = 'true'
        document.head.append(script)
      }
      script.addEventListener('load', renderButton)
    }

    return () => {
      cancelled = true
      script?.removeEventListener('load', renderButton)
    }
  }, [clientId])

  return <div className="google-signin-container" ref={container} aria-label="Continue with Google" />
}
