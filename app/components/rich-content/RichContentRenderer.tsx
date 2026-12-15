import type { ComponentType } from "react";
import PromoBanner from "./PromoBanner";
import type { RichContentConfig, RichContentPropsByType } from "./types";

const componentRegistry: {
  [Type in keyof RichContentPropsByType]: ComponentType<
    RichContentPropsByType[Type]
  >;
} = {
  promoBanner: PromoBanner,
};

export default function RichContentRenderer({
  item,
}: {
  item: RichContentConfig;
}) {
  switch (item.type) {
    case "promoBanner": {
      const Component = componentRegistry.promoBanner;
      return <Component {...item.props} />;
    }
  }
}
