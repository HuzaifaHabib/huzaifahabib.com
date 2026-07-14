/**
 * Inline, render-blocking script that sets theme + accent palette before first
 * paint to avoid a flash of the wrong colours. Theme falls back to the OS
 * preference; palette falls back to the last-shown one (or Tangerine).
 */
export function ThemeScript() {
  const code = `(function(){try{
    var d=document.documentElement;
    var t=localStorage.getItem('theme');
    if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    d.setAttribute('data-theme',t);
    var mode=localStorage.getItem('palette');
    var last=localStorage.getItem('palette-last');
    var pal=(mode&&mode!=='auto')?mode:(last||'tangerine');
    d.setAttribute('data-palette',pal);
  }catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
