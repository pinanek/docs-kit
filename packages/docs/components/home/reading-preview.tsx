import { components } from "@pinanek/docs-kit/mdx";
import styles from "./story.module.css";

const command = "pnpm add your-package";

export function ReadingPreview() {
  return (
    <div className={styles.reading} aria-label="Example documentation page">
      <div className={styles.readingHeader}>
        <strong>Your Project</strong>
        <span>Example documentation</span>
      </div>
      <div className={styles.readingLayout}>
        <div className={styles.readingSidebar} aria-hidden="true">
          <strong>Start here</strong>
          <span>Overview</span>
          <span className={styles.selected}>Installation</span>
          <span>Configuration</span>
        </div>
        <div className={styles.readingContent}>
          <h4>Installation</h4>
          <p>Add the package to your project and start building.</p>
          <h5>Install the package</h5>
          <components.pre data-code={command} data-language="sh" data-title="Terminal">
            <code>
              <span className="syntax-line">
                <span className="syntax-function">pnpm</span> add your-package
              </span>
            </code>
          </components.pre>
          <div className={styles.readingNote}>
            <strong>Tip</strong>
            <p>Keep configuration in version control so your team shares the same setup.</p>
          </div>
          <div className={styles.readingNext}>Next: Configuration</div>
        </div>
      </div>
    </div>
  );
}
