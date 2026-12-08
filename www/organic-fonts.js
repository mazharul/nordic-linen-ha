// Preload Google Fonts: Caprasimo & Figtree for the Organic Theme
if (!document.getElementById('organic-fonts')) {
  const link1 = document.createElement('link');
  link1.rel = 'preconnect';
  link1.href = 'https://fonts.googleapis.com';
  document.head.appendChild(link1);

  const link2 = document.createElement('link');
  link2.rel = 'preconnect';
  link2.crossOrigin = 'anonymous';
  link2.href = 'https://fonts.gstatic.com';
  document.head.appendChild(link2);

  const link3 = document.createElement('link');
  link3.id = 'organic-fonts';
  link3.rel = 'stylesheet';
  link3.href = 'https://fonts.googleapis.com/css2?family=Caprasimo&family=Figtree:wght@400;600;700;800&display=swap';
  document.head.appendChild(link3);
}
