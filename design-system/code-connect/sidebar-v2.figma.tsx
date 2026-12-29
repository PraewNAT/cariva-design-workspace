import figma from "@figma/code-connect";
import { GridViewRounded } from "../src/lib/app/components/app/icons";
import { AppSidebarV2 } from "../src/lib/app/components/app/app-sidebar-v2";
import { SidebarV2CreditCard } from "../src/lib/app/components/app/sidebar-v2-credit-card";
import {
  SidebarV2MenuButton,
  SidebarV2MenuCount,
  SidebarV2MenuSub,
  SidebarV2MenuSubButton,
  SidebarV2MenuSubItem,
  SidebarV2Provider,
} from "../src/lib/app/components/ui/sidebar-v2";

// Figma page "Sidebar V.2", see docs/components/SIDEBAR-V2-FIGMA.md
// Figma file: Cariva Core Design System (XgxprkSY5mGbzIIwlmscCt)

figma.connect(
  AppSidebarV2,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7516-544",
  {
    props: {
      defaultOpen: figma.enum("collapsed", { true: false, false: true }),
    },
    example: ({ defaultOpen }) => (
      <SidebarV2Provider defaultOpen={defaultOpen}>
        <AppSidebarV2
          logo={<span>Logo</span>}
          logoMark={<span>L</span>}
          sections={[
            {
              label: "Header 01",
              items: [
                { label: "Menu", icon: <GridViewRounded />, href: "/", active: true },
              ],
            },
          ]}
        />
      </SidebarV2Provider>
    ),
  },
);

// Figma `credit-card` has no properties, so the numbers are fixed.
figma.connect(
  SidebarV2CreditCard,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7509-6086",
  {
    example: () => (
      <SidebarV2CreditCard
        balance={6500}
        total={10000}
        setting={{ label: "แนะนำ ICD อัตโนมัติ", defaultChecked: true }}
      />
    ),
  },
);

// `showSwitch` is a boolean, not a variant, so it cannot pick another component here: use SidebarV2MenuSwitch.
figma.connect(
  SidebarV2MenuButton,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7436-4361",
  {
    // Listed by hand: the generated import leaves out SidebarV2MenuCount, which a row with a count needs.
    imports: [
      "import { SidebarV2MenuButton, SidebarV2MenuCount } from \"@/lib/app/components/ui/sidebar-v2\"",
    ],
    props: {
      isActive: figma.enum("active", { true: true }),
      disabled: figma.enum("state", { disabled: true }),
      label: figma.string("label"),
      icon: figma.boolean("showIcon", { true: figma.instance("icon"), false: undefined }),
      trailingIcon: figma.boolean("showTrailingIcon", { true: figma.instance("trailingIcon"), false: undefined }),
      // A fixed number (the Figma default): JSX inside figma.boolean is kept as text, so a figma.string in it would show up as code.
      count: figma.boolean("showCount", {
        true: <SidebarV2MenuCount>12</SidebarV2MenuCount>,
        false: undefined,
      }),
    },
    example: ({ isActive, disabled, label, icon, count, trailingIcon }) => (
      <SidebarV2MenuButton isActive={isActive} disabled={disabled}>
        {icon}
        <span>{label}</span>
        {count}
        {trailingIcon}
      </SidebarV2MenuButton>
    ),
  },
);

figma.connect(
  SidebarV2MenuSubItem,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7474-166",
  {
    props: {
      isActive: figma.enum("active", { true: true }),
      disabled: figma.enum("state", { disabled: true }),
    },
    example: ({ isActive, disabled }) => (
      <SidebarV2MenuSubItem>
        <SidebarV2MenuSubButton isActive={isActive} aria-disabled={disabled} href="#">
          <span>Menu</span>
        </SidebarV2MenuSubButton>
      </SidebarV2MenuSubItem>
    ),
  },
);

figma.connect(
  SidebarV2MenuSub,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7474-198",
  {
    example: () => (
      <SidebarV2MenuSub>
        <SidebarV2MenuSubItem>
          <SidebarV2MenuSubButton isActive href="#">
            <span>Menu</span>
          </SidebarV2MenuSubButton>
        </SidebarV2MenuSubItem>
        <SidebarV2MenuSubItem>
          <SidebarV2MenuSubButton href="#">
            <span>Menu</span>
          </SidebarV2MenuSubButton>
        </SidebarV2MenuSubItem>
      </SidebarV2MenuSub>
    ),
  },
);
