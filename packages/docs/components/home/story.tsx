import { createSignal, For, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import styles from "./story.module.css";

const chapters = [
  {
    label: "Write",
    title: "Start with your words.",
    description:
      "A title, a description, and the guide you wanted to write. Keep your content in Markdown or MDX. Code, alerts, and page outlines are handled by the shared pipeline.",
  },
  {
    label: "Configure",
    title: "Make it your project.",
    description:
      "Set your name, navigation, and public URL in one config file. Keep your assets alongside the content. There are no framework routes or build plugins to maintain.",
  },
  {
    label: "Read",
    title: "A familiar place to read.",
    description:
      "Give every guide a place in the sidebar. Let readers follow the page outline, copy a command, search the site, and move to the next page. The layout adapts to their screen and theme.",
  },
  {
    label: "Ship",
    title: "Build once. Read anywhere.",
    description:
      "One command turns your content into static pages and a local search index. Publish the output to your static host, including sites served under a project subpath.",
  },
] as const;

const desktopStory =
  "(min-width: 1152px) and (min-height: 768px) and (prefers-reduced-motion: no-preference)";

export function HomeStory(props: { previews: (() => JSX.Element)[] }) {
  const [phase, setPhase] = createSignal(0);
  const sections: HTMLElement[] = [];

  onSettled(() => {
    const media = window.matchMedia(desktopStory);
    let frame: number | undefined;

    const measure = () => {
      frame = undefined;
      let next = 0;

      if (media.matches) {
        for (const [index, section] of sections.entries()) {
          if (!section || section.getBoundingClientRect().top > window.innerHeight * 0.42) break;
          next = index;
        }
      }

      setPhase((previous) => (previous === next ? previous : next));
    };

    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  });

  return (
    <section class={styles.story} aria-labelledby="home-story">
      <header class={styles.heading}>
        <h2 id="home-story">From a Markdown file to a place worth reading.</h2>
      </header>
      <div class={styles.layout}>
        <div class={styles.chapters}>
          {chapters.map((chapter, index) => (
            <article
              class={styles.chapter}

              ref={(element) => {
                sections[index] = element;
              }}
            >
              <div class={styles.chapterText} data-active={phase() === index || undefined}>
                <h3>{chapter.title}</h3>
                <p>{chapter.description}</p>
              </div>
              <div class={styles.inline}>{props.previews[index]!()}</div>
            </article>
          ))}
        </div>
        <div class={styles.stage}>
          <ol class={styles.progress} aria-label="From content to published documentation">
            {chapters.map((chapter, index) => (
              <li aria-current={phase() === index ? "step" : undefined}>{chapter.label}</li>
            ))}
          </ol>
          <For each={props.previews}>
            {(preview, index) => (
              <div hidden={phase() !== index()} class={styles.preview}>
                {preview()}
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
