import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { OmnyWorkspaceSettingsMock } from "./omny";

const meta = {
  title: "case-study/mockups/Omny"
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const WorkspaceSettings: Story = { render: () => <OmnyWorkspaceSettingsMock /> };
