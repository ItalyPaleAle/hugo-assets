import mermaid from 'mermaid';

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function siteColor(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getThemeVariables() {
  const bg = siteColor('--bg');
  const panel = siteColor('--panel');
  const ink = siteColor('--ink');
  const inkSoft = siteColor('--ink-soft');
  const inkMuted = siteColor('--ink-muted');
  const rule = siteColor('--rule');
  const accent = siteColor('--accent');
  const chipBg = siteColor('--chip-bg');
  const calloutBg = siteColor('--callout-bg');

  const line = inkMuted;

  return {
    background: bg,
    mainBkg: panel,
    primaryColor: chipBg,
    primaryTextColor: ink,
    primaryBorderColor: rule,
    secondaryColor: calloutBg,
    secondaryTextColor: ink,
    secondaryBorderColor: rule,
    tertiaryColor: bg,
    tertiaryTextColor: ink,
    tertiaryBorderColor: rule,
    lineColor: line,
    textColor: inkSoft,
    titleColor: ink,
    nodeTextColor: ink,
    nodeBorder: rule,
    clusterBkg: calloutBg,
    clusterBorder: rule,
    edgeLabelBackground: bg,
    labelTextColor: inkSoft,
    actorBkg: panel,
    actorBorder: rule,
    actorTextColor: ink,
    actorLineColor: line,
    signalColor: line,
    signalTextColor: inkSoft,
    activationBkgColor: chipBg,
    activationBorderColor: rule,
    sequenceNumberColor: ink,
    noteBkgColor: calloutBg,
    noteBorderColor: rule,
    noteTextColor: inkSoft,
    labelBoxBkgColor: panel,
    labelBoxBorderColor: rule,
    loopTextColor: inkSoft,
    altBackground: calloutBg,
    sectionBkgColor: chipBg,
    sectionBkgColor2: bg,
    taskBorderColor: rule,
    taskTextColor: ink,
    taskTextOutsideColor: inkSoft,
    taskTextLightColor: ink,
    gridColor: rule,
    todayLineColor: accent,
  };
}

// Mermaid doesn't measure the page, and draws Gantt charts 1200px wide unless told otherwise, which makes them unreadable once scaled down to fit the content column
function getGanttConfig() {
  const widths = Array.from(document.querySelectorAll('pre.mermaid'), (el) => el.clientWidth);
  const width = Math.max(...widths);

  // The width is 0 when all diagrams are hidden, for example in an inactive tab
  return width > 0 ? { useWidth: width } : {};
}

function initializeMermaid() {
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    fontFamily: 'Geist, system-ui, sans-serif',
    themeVariables: getThemeVariables(),
    gantt: getGanttConfig(),
  });
}

async function renderMermaid() {
  initializeMermaid();
  // Match the <pre> only, because the SVGs that mermaid generates have the "mermaid" class too
  await mermaid.run({ querySelector: 'pre.mermaid' });
}

// Rendering replaces the source of each diagram with an SVG, so save it to be able to render again when the color scheme changes
// This saves the HTML, since text content would drop the line breaks (<br/>) in labels
document.querySelectorAll('pre.mermaid').forEach((el) => {
  el.dataset.src = el.innerHTML;
});

await renderMermaid();

darkQuery.addEventListener('change', async () => {
  document.querySelectorAll('pre.mermaid').forEach((el) => {
    el.removeAttribute('data-processed');
    el.innerHTML = el.dataset.src;
  });
  await renderMermaid();
});
