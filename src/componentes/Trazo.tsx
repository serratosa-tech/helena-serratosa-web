/**
 * Palabra destacada del H1: en coñac y con un trazo dibujado a mano debajo.
 * El trazo es un SVG decorativo en línea (sin peticiones) que mide lo mismo que la palabra y va
 * en `em`, así que crece con la letra y la acompaña si cambia de línea (ver `.trazo` en global.css).
 */
export function Trazo({ children }: { children: string }) {
  return (
    <span className="trazo">
      {children}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 200 20" preserveAspectRatio="none">
        <path d="M3 14C38 6 84 3 126 6c26 2 50 3 71 1 2 0 2 3 0 3-22 3-46 3-71 2C86 10 42 12 5 18c-3 1-5-3-2-4Z" />
      </svg>
    </span>
  )
}
