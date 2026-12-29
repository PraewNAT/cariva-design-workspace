import figma from "@figma/code-connect";
import { MoonIcon, SunIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "../src/lib/app/components/ui/toggle-group";
import { LanguageSwitcher } from "../src/lib/app/components/app/language-switcher";

// Generated from the Figma component sets listed in docs/components/FIGMA-NAMING.md
// Figma file: Cariva Core Design System (XgxprkSY5mGbzIIwlmscCt)

figma.connect(
  ToggleGroupItem,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7204-64425",
  {
    props: {
      label: figma.string("label"),
      disabled: figma.enum("state", { "disabled": true }),
    },
    example: ({ label, disabled }) => (
      <ToggleGroupItem value="a" disabled={disabled}>{label}</ToggleGroupItem>
    ),
  },
);

figma.connect(
  ToggleGroup,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7204-64515",
  {
    props: {
      orientation: figma.enum("orientation", { "horizontal": "horizontal", "vertical": "vertical" }),
      variant: figma.enum("appearance", { "default": "default", "outline": "outline" }),
    },
    example: ({ orientation, variant }) => (
      <ToggleGroup orientation={orientation} variant={variant}>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
);

figma.connect(
  ToggleGroup,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=6939-31550",
  {
    props: {
      orientation: figma.enum("orientation", { "horizontal": "horizontal", "vertical": "vertical" }),
      size: figma.enum("size", { "xs": "xs", "sm": "sm", "default": "default", "lg": "lg" }),
    },
    example: ({ orientation, size }) => (
      <ToggleGroup variant="joined" orientation={orientation} size={size}>
        <ToggleGroupItem value="a">One</ToggleGroupItem>
        <ToggleGroupItem value="b">Two</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
);

figma.connect(
  ToggleGroupItem,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=6938-236",
  {
    props: {
      size: figma.enum("size", { "xs": "xs", "sm": "sm", "default": "default", "lg": "lg" }),
      selected: figma.enum("selected", { "true": ["a"], "false": [] }),
      disabled: figma.enum("state", { "disabled": true }),
      label: figma.string("label"),
    },
    example: ({ size, selected, disabled, label }) => (
      <ToggleGroup variant="joined" size={size} defaultValue={selected}>
        <ToggleGroupItem value="a" disabled={disabled}>{label}</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
);

figma.connect(
  LanguageSwitcher,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7204-64498",
  {
    props: {
      disabled: figma.enum("disabled", { true: true, false: false }),
    },
    example: ({ disabled }) => (
      <LanguageSwitcher disabled={disabled} />
    ),
  },
);

// Page "Switch": toggle-group-pill and toggle-group-pill-item (variant="pill").
// Items are written out instead of figma.children: nested items would all repeat the same `value`.
figma.connect(
  ToggleGroup,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7441-380",
  {
    variant: { "content": "text" },
    props: {
      size: figma.enum("size", { "sm": "sm", "default": "default", "lg": "lg" }),
    },
    example: ({ size }) => (
      <ToggleGroup variant="pill" size={size} defaultValue={["th"]} aria-label="ภาษา">
        <ToggleGroupItem value="th">ไทย</ToggleGroupItem>
        <ToggleGroupItem value="en">EN</ToggleGroupItem>
      </ToggleGroup>
    ),
  },
);

figma.connect(
  ToggleGroup,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7441-380",
  {
    variant: { "content": "icon" },
    props: {
      size: figma.enum("size", { "sm": "sm", "default": "default", "lg": "lg" }),
    },
    example: ({ size }) => (
      <ToggleGroup variant="pill" size={size} defaultValue={["light"]} aria-label="ธีม">
        <ToggleGroupItem value="light" aria-label="สว่าง"><SunIcon /></ToggleGroupItem>
        <ToggleGroupItem value="dark" aria-label="มืด"><MoonIcon /></ToggleGroupItem>
      </ToggleGroup>
    ),
  },
);

figma.connect(
  ToggleGroupItem,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7441-340",
  {
    props: {
      disabled: figma.enum("state", { "disabled": true }),
      // An icon alone has no name for screen readers, so the example asks for one.
      ariaLabel: figma.enum("content", { "icon": "ชื่อปุ่ม" }),
      content: figma.enum("content", { "text": figma.string("label"), "icon": figma.instance("icon") }),
    },
    example: ({ disabled, ariaLabel, content }) => (
      <ToggleGroupItem value="th" aria-label={ariaLabel} disabled={disabled}>{content}</ToggleGroupItem>
    ),
  },
);
