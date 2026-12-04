import blastRadius from "@sintesis/onyx/blast-radius.json";
import { useEffect, useId, useState } from "react";

// Loaded per theme on demand: all 14 themes' CSS and resolved JSON together run past 2 MB.
// Primer's theme CSS is scoped to its own data-* selectors, so once loaded it can stay.
const primerCss = import.meta.glob(
  "/node_modules/@primer/primitives/dist/css/functional/themes/*.css",
);
// Onyx CSS as text, so the toggle can add and remove it
const onyxCss = import.meta.glob<string>(
  "/node_modules/@sintesis/onyx/dist/css/*.css",
  { query: "?inline", import: "default" },
);
type Resolved = Record<string, string>;
const onyxJson = import.meta.glob<Resolved>(
  "/node_modules/@sintesis/onyx/dist/json/*.json",
  { import: "default" },
);
const primerJson = import.meta.glob<Resolved>(
  "/node_modules/@sintesis/onyx/dist/baseline/*.json",
  { import: "default" },
);

const themes = Object.keys(blastRadius) as (keyof typeof blastRadius)[];
type ThemeName = (typeof themes)[number];

type ThemeAssets = {
  theme: ThemeName;
  onyxCss: string;
  primer: Resolved;
  withOnyx: Resolved;
};

async function loadTheme(theme: ThemeName): Promise<ThemeAssets> {
  const onyx = `/node_modules/@sintesis/onyx/dist`;
  const [, css, primer, withOnyx] = await Promise.all([
    primerCss[
      `/node_modules/@primer/primitives/dist/css/functional/themes/${theme}.css`
    ](),
    onyxCss[`${onyx}/css/${theme}.css`](),
    primerJson[`${onyx}/baseline/${theme}.json`](),
    onyxJson[`${onyx}/json/${theme}.json`](),
  ]);
  return { theme, onyxCss: css, primer, withOnyx };
}

/** Primer's theme CSS selects on data-color-mode plus data-<mode>-theme, with underscores. */
const themeAttributes = (theme: ThemeName) => {
  const mode = theme.startsWith("dark") ? "dark" : "light";
  return {
    "data-color-mode": mode,
    [`data-${mode}-theme`]: theme.replace(/-/g, "_"),
  };
};

function Swatch({ color }: { color: string | undefined }) {
  return (
    <span className="swatch">
      <span className="swatch-chip" style={{ background: color }} />
      <code>{color ?? "—"}</code>
    </span>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="checkbox-box" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      </span>
      {label}
    </label>
  );
}

/** Initial state from the URL, e.g. `onyx.html?theme=dark-dimmed&onyx=off`, for sharing a view. */
const params = new URLSearchParams(window.location.search);
const requested = params.get("theme");
const initial = {
  theme: themes.find((name) => name === requested) ?? "light",
  onyx: params.get("onyx") !== "off",
};

export default function OnyxDemo() {
  const [theme, setTheme] = useState<ThemeName>(initial.theme);
  const [onyx, setOnyx] = useState(initial.onyx);
  const [subscribed, setSubscribed] = useState(true);
  const [assets, setAssets] = useState<ThemeAssets>();
  const themeSelectId = useId();

  useEffect(() => {
    let current = true;
    loadTheme(theme).then((loaded) => current && setAssets(loaded));
    return () => {
      current = false;
    };
  }, [theme]);

  useEffect(() => {
    if (!onyx || !assets) return;
    const style = document.createElement("style");
    style.dataset.onyx = assets.theme;
    style.textContent = assets.onyxCss;
    document.head.append(style);
    return () => style.remove();
  }, [assets, onyx]);

  // Keep showing the last loaded theme until the next one arrives
  const shown = assets?.theme ?? theme;
  const { primer = {}, withOnyx = {} } = assets ?? {};
  // The JSON holds color tokens only; composites such as focus.outline have no swatch
  const changedColors = blastRadius[shown].filter((path) => path in withOnyx);

  return (
    <div className="onyx-page" {...themeAttributes(shown)}>
      <header className="onyx-header">
        <div>
          <h1>Onyx</h1>
          <p className="onyx-tagline">
            GitHub Primer, in monochrome: a token-layer extension, checked in
            all 14 Primer themes.
          </p>
        </div>
        <div className="onyx-controls">
          <label htmlFor={themeSelectId}>Primer theme</label>
          <select
            id={themeSelectId}
            value={theme}
            onChange={(event) => setTheme(event.target.value as ThemeName)}
          >
            {themes.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <Checkbox label="Apply Onyx" checked={onyx} onChange={setOnyx} />
        </div>
      </header>

      <main>
        <section aria-labelledby="specimen-heading">
          <h2 id="specimen-heading">Live specimen</h2>
          <p>
            Every color here is a Primer CSS variable, so it shows what a Primer
            UI gets at runtime. Read about{" "}
            <a href="https://primer.style/primitives">Primer primitives</a>, or
            select this sentence to see the selection color.
          </p>
          <div className="specimen-row">
            <span className="label-accent">Accent label</span>
            <span className="counter-emphasis">12</span>
            <button type="button" className="button-outline">
              Focus me (Tab)
            </button>
            <Checkbox
              label="Watch this repository"
              checked={subscribed}
              onChange={setSubscribed}
            />
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-label="Release progress"
            aria-valuenow={64}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: "64%" }} />
          </div>
          <div className="stone">
            <strong>onyx.bgColor.stone</strong>
            <span>
              Onyx-only surface. Without Onyx these variables don't exist, so
              this band falls back to the page.
            </span>
          </div>
        </section>

        <section aria-labelledby="radius-heading">
          <h2 id="radius-heading">
            Blast radius in {shown}: {changedColors.length} Primer colors
          </h2>
          <p>
            Every Primer color token whose resolved value Onyx changes in this
            theme, from the build's <code>dist/blast-radius.json</code>.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Primer</th>
                <th scope="col">Onyx</th>
              </tr>
            </thead>
            <tbody>
              {changedColors.map((path) => (
                <tr key={path}>
                  <th scope="row">
                    <code>{path}</code>
                  </th>
                  <td>
                    <Swatch color={primer[path]} />
                  </td>
                  <td>
                    <Swatch color={withOnyx[path]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
