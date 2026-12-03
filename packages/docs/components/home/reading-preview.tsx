import { CodeBlock } from "@pinanek/docskit/mdx";
import styles from "./story.module.css";

const command = "pnpm add your-package";

export function ReadingPreview() {
  return (
    <div class={styles.reading} aria-label="Example documentation page">
      <div class={styles.readingHeader}>
        <strong>Your Project</strong>
        <span>Example documentation</span>
      </div>
      <div class={styles.readingLayout}>
        <div class={styles.readingSidebar} aria-hidden="true">
          <strong>Start here</strong>
          <span>Overview</span>
          <span class={styles.selected}>Installation</span>
          <span>Configuration</span>
        </div>
        <div class={styles.readingContent}>
          <h4>Installation</h4>
          <p>Add the package to your project and start building.</p>
          <h5>Install the package</h5>
          <CodeBlock data-code={command} data-language="sh" data-title="Terminal">
            <code>
              <span class="syntax-line">
                <span class="syntax-function">pnpm</span> add your-package
              </span>
            </code>
          </CodeBlock>
          <div class={styles.readingNote}>
            <strong>Tip</strong>
            <p>Keep configuration in version control so your team shares the same setup.</p>
          </div>
          <div class={styles.readingNext}>Next: Configuration</div>
        </div>
      </div>
    </div>
  );
}
