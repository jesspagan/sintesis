import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent } from 'storybook/test'

function Checkbox({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
      />
      <span className="checkbox-box" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      </span>
      {label}
    </label>
  )
}

/**
 * Primer's accent roles, drawn only with Primer and Onyx CSS variables. Use the toolbar to pick
 * a Primer theme and to compare Onyx with plain Primer.
 */
const meta = {
  title: 'Onyx/Specimens',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Link: Story = {
  render: () => (
    <p>
      Read about <a href="https://primer.style/primitives">Primer primitives</a>. Onyx links match
      body text, so they keep their underline.
    </p>
  ),
}

export const Selection: Story = {
  render: () => (
    <p>Select this sentence to see Primer's selection color, which Onyx turns to ink.</p>
  ),
}

export const Checkboxes: Story = {
  render: () => (
    <div className="specimen-row">
      <Checkbox label="Watch this repository" defaultChecked />
      <Checkbox label="Notify me of releases" />
    </div>
  ),
}

export const AccentLabelAndCounter: Story = {
  name: 'Accent label and counter',
  render: () => (
    <div className="specimen-row">
      <span className="label-accent">Accent label</span>
      <span className="counter-emphasis">12</span>
    </div>
  ),
}

export const OutlineButton: Story = {
  name: 'Outline button and focus ring',
  render: () => (
    <button type="button" className="button-outline">
      Focus me (Tab)
    </button>
  ),
  play: async ({ canvas }) => {
    // Tab, not focus(), so :focus-visible draws the ring. In the root Storybook the in-canvas
    // controls come first, so keep tabbing until the button has focus.
    const button = canvas.getByRole('button', { name: 'Focus me (Tab)' })
    for (let presses = 0; presses < 5 && document.activeElement !== button; presses++) {
      await userEvent.tab()
    }
    await expect(button).toHaveFocus()
  },
}

export const Progress: Story = {
  render: () => (
    <div
      className="progress"
      role="progressbar"
      aria-label="Release progress"
      aria-valuenow={64}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: '64%' }} />
    </div>
  ),
}

export const Stone: Story = {
  render: () => (
    <div className="stone">
      <strong>onyx.bgColor.stone</strong>
      <span>
        Onyx-only surface. Without Onyx these variables don't exist, so this band falls back to the
        page.
      </span>
    </div>
  ),
}
