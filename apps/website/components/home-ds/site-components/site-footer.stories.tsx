import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { homeContent } from "@/lib/site-content";
import { SiteFooter } from "./site-footer";

const meta = {
  title: "home-ds/site-components/SiteFooter",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  // The real footer always renders on the CTA's dark surface, so the story
  // supplies that context rather than showing the component on white.
  decorators: [
    (Story) => (
      <div className="ds-inverted bg-ds-surface-ink">
        <Story />
      </div>
    )
  ]
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    email: homeContent.footer.email,
    linkedinUrl: homeContent.footer.linkedinUrl,
    resumeUrl: homeContent.resumeUrl,
    footerNote: homeContent.footerNote,
    location: homeContent.footer.location
  }
};
