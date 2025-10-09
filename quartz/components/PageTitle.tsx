import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={baseDir}>{title}</a>
      <img class="page-title-logo" id="logo-white" src="./../static/bat-logo-white.png" alt="logo" />
      <img class="page-title-logo" id="logo-black" src="./../static/bat-logo-black.png" alt="logo" />
    </h2>
  )
}

PageTitle.css = `
.page-title {
  font-size: 1.75rem;
  margin: 0;
  font-family: var(--titleFont);
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-weight: 800;
  font-style: italic;
  
}

html[saved-theme="light"] #logo-white {
  display: none;
}
html[saved-theme="light"] #logo-black {
  display: block;
}

html[saved-theme="dark"] #logo-white {
  display: block;
}
html[saved-theme="dark"] #logo-black {
  display: none;
}

.page-title img.page-title-logo {
  width: 7rem;
  height: 7rem;
}

@media (max-width: 800px) { /* breakpoint mobile */
  .page-title {
    flex-direction: row; /* logo al lado del título */
    justify-content: center;
    text-align: left;
    gap: 0.5rem;
    
  }

  .page-title img.page-title-logo {
    width: 2rem;  /* más pequeño */
    height: 2rem;
    order: 0;

  }

  .page-title a {
    font-size: 1.2rem; /* título más pequeño */
    order: 1;
  }
}

`

export default (() => PageTitle) satisfies QuartzComponentConstructor
