/**
 * Inline, render-blocking script that sets the theme before first paint to
 * avoid a flash of the wrong theme. Reads the persisted choice, falling back
 * to the OS preference. Kept tiny and dependency-free on purpose.
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
