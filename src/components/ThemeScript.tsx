export function ThemeScript() {
  const code = `
  (() => {
    let saved;
    try { saved = localStorage.getItem('theme'); } catch {}
    const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
