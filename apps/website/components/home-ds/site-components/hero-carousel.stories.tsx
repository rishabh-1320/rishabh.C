import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { homeContent } from "@/lib/site-content";
import { HeroCarousel } from "./hero-carousel";

const meta = {
  title: "home-ds/site-components/HeroCarousel",
  component: HeroCarousel
} satisfies Meta<typeof HeroCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Exactly what the homepage renders today: one real image, two empty slots. */
export const Default: Story = {
  args: { slides: homeContent.hero.dashboards }
};

/** How it looks once all three images are in — the real image stands in for all three. */
export const AllThreeFilled: Story = {
  args: {
    slides: [
      { ...homeContent.hero.dashboards[0], caption: "Enterprise analytics dashboard" },
      { ...homeContent.hero.dashboards[0], caption: "Marketplace performance" },
      { ...homeContent.hero.dashboards[0], caption: "HR operations" }
    ]
  }
};

/** A single dashboard: no dots, no caption row, no auto-advance. */
export const SingleSlide: Story = {
  args: { slides: [homeContent.hero.dashboards[0]] }
};
