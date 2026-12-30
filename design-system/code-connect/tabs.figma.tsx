import figma from "@figma/code-connect";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/lib/app/components/ui/tabs";

// Generated from the Figma component sets listed in docs/components/FIGMA-NAMING.md
// Figma file: Cariva Core Design System (XgxprkSY5mGbzIIwlmscCt)

figma.connect(
  TabsList,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=6086-59",
  {
    props: {
      size: figma.enum("size", { "default": "default", "sm": "sm" }),
    },
    example: ({ size }) => (
      <Tabs defaultValue="a">
        <TabsList variant="standard" size={size}>
          <TabsTrigger value="a">Tab</TabsTrigger>
          <TabsTrigger value="b">Tab</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  },
);

figma.connect(
  TabsTrigger,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=4724-141435",
  {
    props: {
      label: figma.string("Label text"),
    },
    example: ({ label }) => (
      <TabsTrigger value="a">{label}</TabsTrigger>
    ),
  },
);

figma.connect(
  TabsList,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=3875-4462",
  {
    props: {
      stretch: figma.enum("stretch", { true: true, false: false }),
      tabVariant: figma.enum("tabVariant", { "default": "default", "line": "line" }),
    },
    example: ({ stretch, tabVariant }) => (
      <Tabs defaultValue="a">
        <TabsList variant="pills" stretch={stretch} tabVariant={tabVariant}>
          <TabsTrigger value="a">Tab</TabsTrigger>
          <TabsTrigger value="b">Tab</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  },
);

figma.connect(
  TabsTrigger,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=3875-4448",
  {
    props: {
      label: figma.string("label"),
    },
    example: ({ label }) => (
      <TabsTrigger value="a">{label}</TabsTrigger>
    ),
  },
);

figma.connect(
  TabsTrigger,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=4725-18223",
  {
    // The size and the look come from the list, so it is part of the example.
    props: {
      size: figma.enum("size", { "default": "default", "sm": "sm", "lg": "lg" }),
      badge: figma.boolean("showBadge", { true: "125", false: undefined }),
    },
    example: ({ size, badge }) => (
      <TabsList variant="folder" size={size}>
        <TabsTrigger value="a" badge={badge}>Tab</TabsTrigger>
      </TabsList>
    ),
  },
);

// The panel is on by default. `firstTabSelected` only squares a corner, which code does by itself.
figma.connect(
  TabsList,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7675-850",
  {
    props: {
      size: figma.enum("size", { "default": "default", "sm": "sm", "lg": "lg" }),
    },
    example: ({ size }) => (
      <Tabs defaultValue="a">
        <TabsList variant="folder" size={size}>
          <TabsTrigger value="a">Tab</TabsTrigger>
          <TabsTrigger value="b">Tab</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Content</TabsContent>
        <TabsContent value="b">Content</TabsContent>
      </Tabs>
    ),
  },
);

// TabsList adds this button by itself when the tabs do not fit; only its label can be set.
figma.connect(
  TabsList,
  "https://www.figma.com/design/XgxprkSY5mGbzIIwlmscCt/Cariva-Core-Design-System?node-id=7675-609",
  {
    props: {
      label: figma.string("label"),
      size: figma.enum("size", { "default": "default", "sm": "sm", "lg": "lg" }),
    },
    example: ({ label, size }) => (
      <TabsList variant="folder" size={size} moreLabel={label}>
        <TabsTrigger value="a">Tab</TabsTrigger>
      </TabsList>
    ),
  },
);
