export type PromoBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export type RichContentPropsByType = {
  promoBanner: PromoBannerProps;
};

export type RichContentConfig = {
  [Type in keyof RichContentPropsByType]: {
    id: string;
    type: Type;
    afterRow: number;
    props: RichContentPropsByType[Type];
  };
}[keyof RichContentPropsByType];
