import { type ComponentProps } from "solid-js"

const KritiAiIconSvg = (props: { class?: string; ref?: SVGSVGElement | ((el: SVGSVGElement) => void); component: string }) => {
  const gradId = `kritiai-grad-${props.component}`
  return (
    <svg
      ref={props.ref}
      data-component={props.component}
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#06A8D8" />
          <stop offset="100%" stop-color="#4B52D1" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22" fill={`url(#${gradId})`} />
      {/* White rounded A */}
      <path
        d="M50 15C52.2 15 54.2 16.2 55.2 18.2L84.5 79.5C86.1 82.9 83.6 86.8 79.8 86.8H66.5C64.2 86.8 62.1 85.4 61.2 83.3L53.8 66.8C52.3 63.5 47.7 63.5 46.2 66.8L38.8 83.3C37.9 85.4 35.8 86.8 33.5 86.8H20.2C16.4 86.8 13.9 82.9 15.5 79.5L44.8 18.2C45.8 16.2 47.8 15 50 15Z"
        fill="#FFFFFF"
      />
      {/* Blue i-dot + k inside the A */}
      <circle cx="45.5" cy="37" r="3.4" fill={`url(#${gradId})`} />
      <path
        d="M45.5 44.5V66.5M45.5 56L56 46.5M48.5 53.5L56.5 66.5"
        stroke={`url(#${gradId})`}
        stroke-width="6.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  )
}

export const Mark = (props: { class?: string }) => {
  return <KritiAiIconSvg class={props.class} component="logo-mark" />
}

export const Splash = (props: Pick<ComponentProps<"svg">, "ref" | "class">) => {
  return <KritiAiIconSvg ref={props.ref} class={props.class} component="logo-splash" />
}

export const Logo = (props: { class?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 234 48"
      fill="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <defs>
        <linearGradient id="kritiai-logo-grad" x1="12" y1="4" x2="52" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#06A8D8" />
          <stop offset="100%" stop-color="#4B52D1" />
        </linearGradient>
      </defs>
      <rect x="12" y="4" width="40" height="40" rx="9" fill="url(#kritiai-logo-grad)" />
      <path
        d="M32 10C32.9 10 33.7 10.5 34.1 11.3L45.8 35.8C46.4 37.2 45.4 38.7 43.9 38.7H38.6C37.7 38.7 36.8 38.2 36.5 37.3L33.5 30.7C32.9 29.4 31.1 29.4 30.5 30.7L27.5 37.3C27.2 38.2 26.3 38.7 25.4 38.7H20.1C18.6 38.7 17.6 37.2 18.2 35.8L29.9 11.3C30.3 10.5 31.1 10 32 10Z"
        fill="#FFFFFF"
      />
      <circle cx="30.2" cy="18.8" r="1.4" fill="url(#kritiai-logo-grad)" />
      <path
        d="M30.2 21.8V30.6M30.2 26.4L34.4 22.6M31.4 25.4L34.6 30.6"
        stroke="url(#kritiai-logo-grad)"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <text
        x="66"
        y="34"
        font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        font-weight="800"
        font-size="30"
        letter-spacing="-0.03em"
        fill="var(--icon-strong-base, currentColor)"
      >
        KritiAi
      </text>
    </svg>
  )
}
