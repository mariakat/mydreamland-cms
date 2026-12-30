import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksDivider extends Struct.ComponentSchema {
  collectionName: 'components_blocks_dividers';
  info: {
    description: '\u03A4\u03B1 \u2726\u2726\u2726 \u03B1\u03BD\u03AC\u03BC\u03B5\u03C3\u03B1 \u03C3\u03B5 \u03B5\u03BD\u03CC\u03C4\u03B7\u03C4\u03B5\u03C2';
    displayName: '\u0394\u03B9\u03B1\u03C7\u03C9\u03C1\u03B9\u03C3\u03C4\u03B9\u03BA\u03CC';
    icon: 'minus';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface BlocksGallery extends Struct.ComponentSchema {
  collectionName: 'components_blocks_gallerys';
  info: {
    description: '\u03A0\u03BF\u03BB\u03BB\u03AD\u03C2 \u03C6\u03C9\u03C4\u03BF\u03B3\u03C1\u03B1\u03C6\u03AF\u03B5\u03C2 \u03C3\u03B5 \u03C0\u03BB\u03AD\u03B3\u03BC\u03B1';
    displayName: '\u0393\u03BA\u03B1\u03BB\u03B5\u03C1\u03AF';
    icon: 'landscape';
  };
  attributes: {
    caption: Schema.Attribute.String;
    images: Schema.Attribute.Media<'images', true> & Schema.Attribute.Required;
  };
}

export interface BlocksImage extends Struct.ComponentSchema {
  collectionName: 'components_blocks_images';
  info: {
    description: '\u039C\u03AF\u03B1 \u03C6\u03C9\u03C4\u03BF\u03B3\u03C1\u03B1\u03C6\u03AF\u03B1 \u03BC\u03B5 \u03BB\u03B5\u03B6\u03AC\u03BD\u03C4\u03B1';
    displayName: '\u0395\u03B9\u03BA\u03CC\u03BD\u03B1';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    wide: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface BlocksInstagram extends Struct.ComponentSchema {
  collectionName: 'components_blocks_instagrams';
  info: {
    description: 'Link \u03B1\u03C0\u03CC \u03B4\u03B7\u03BC\u03CC\u03C3\u03B9\u03BF post \u03AE reel \u03C4\u03BF\u03C5 Instagram';
    displayName: 'Instagram post';
    icon: 'picture';
  };
  attributes: {
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksQuote extends Struct.ComponentSchema {
  collectionName: 'components_blocks_quotes';
  info: {
    description: '\u03A6\u03C1\u03AC\u03C3\u03B7 \u03C0\u03BF\u03C5 \u03BE\u03B5\u03C7\u03C9\u03C1\u03AF\u03B6\u03B5\u03B9, \u03C3\u03C4\u03BF \u03C1\u03BF\u03B6 \u03BA\u03BF\u03C5\u03C4\u03AF';
    displayName: '\u0391\u03C0\u03CC\u03C6\u03B8\u03B5\u03B3\u03BC\u03B1';
    icon: 'quote';
  };
  attributes: {
    author: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface BlocksRecipe extends Struct.ComponentSchema {
  collectionName: 'components_blocks_recipes';
  info: {
    description: '\u039C\u03B5\u03C1\u03AF\u03B4\u03B5\u03C2, \u03C7\u03C1\u03CC\u03BD\u03BF\u03B9, \u03C5\u03BB\u03B9\u03BA\u03AC \u03BA\u03B1\u03B9 \u03B2\u03AE\u03BC\u03B1\u03C4\u03B1';
    displayName: '\u03A3\u03C5\u03BD\u03C4\u03B1\u03B3\u03AE';
    icon: 'restaurant';
  };
  attributes: {
    cookTime: Schema.Attribute.String;
    ingredients: Schema.Attribute.Text & Schema.Attribute.Required;
    notes: Schema.Attribute.Text;
    prepTime: Schema.Attribute.String;
    servings: Schema.Attribute.String;
    steps: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface BlocksRelatedArticle extends Struct.ComponentSchema {
  collectionName: 'components_blocks_related_articles';
  info: {
    description: '\u039A\u03AC\u03C1\u03C4\u03B1 \u03C0\u03C1\u03BF\u03C2 \u03AC\u03BB\u03BB\u03BF \u03AC\u03C1\u03B8\u03C1\u03BF \u03C4\u03BF\u03C5 blog';
    displayName: '\u0394\u03B9\u03AC\u03B2\u03B1\u03C3\u03B5 \u03B5\u03C0\u03AF\u03C3\u03B7\u03C2';
    icon: 'link';
  };
  attributes: {
    article: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u0394\u03B9\u03AC\u03B2\u03B1\u03C3\u03B5 \u03B5\u03C0\u03AF\u03C3\u03B7\u03C2'>;
  };
}

export interface BlocksSpotify extends Struct.ComponentSchema {
  collectionName: 'components_blocks_spotifys';
  info: {
    description: 'Link \u03B1\u03C0\u03CC \u03C4\u03C1\u03B1\u03B3\u03BF\u03CD\u03B4\u03B9, \u03AC\u03BB\u03BC\u03C0\u03BF\u03C5\u03BC, playlist \u03AE podcast \u03C4\u03BF\u03C5 Spotify';
    displayName: 'Spotify';
    icon: 'music';
  };
  attributes: {
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_texts';
  info: {
    description: '\u03A0\u03B1\u03C1\u03AC\u03B3\u03C1\u03B1\u03C6\u03BF\u03B9, \u03C4\u03AF\u03C4\u03BB\u03BF\u03B9, \u03BB\u03AF\u03C3\u03C4\u03B5\u03C2 \u03BA\u03B1\u03B9 \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03BC\u03BF\u03B9';
    displayName: '\u039A\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF';
    icon: 'align-left';
  };
  attributes: {
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface BlocksYoutube extends Struct.ComponentSchema {
  collectionName: 'components_blocks_youtubes';
  info: {
    description: 'Link \u03B1\u03C0\u03CC \u03B2\u03AF\u03BD\u03C4\u03B5\u03BF \u03C4\u03BF\u03C5 YouTube';
    displayName: 'YouTube';
    icon: 'play';
  };
  attributes: {
    caption: Schema.Attribute.String;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlogReviewCard extends Struct.ComponentSchema {
  collectionName: 'components_blog_review_cards';
  info: {
    description: '\u03A3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1 \u03C4\u03B1\u03B9\u03BD\u03AF\u03B1\u03C2, \u03C3\u03B5\u03B9\u03C1\u03AC\u03C2 \u03AE \u03B2\u03B9\u03B2\u03BB\u03AF\u03BF\u03C5 \u03C0\u03BF\u03C5 \u03C3\u03C7\u03BF\u03BB\u03B9\u03AC\u03B6\u03B5\u03B9 \u03C4\u03BF \u03AC\u03C1\u03B8\u03C1\u03BF';
    displayName: '\u039A\u03AC\u03C1\u03C4\u03B1 \u03BA\u03C1\u03B9\u03C4\u03B9\u03BA\u03AE\u03C2';
    icon: 'star';
  };
  attributes: {
    creator: Schema.Attribute.String;
    genre: Schema.Attribute.String;
    kind: Schema.Attribute.Enumeration<
      [
        '\u03A4\u03B1\u03B9\u03BD\u03AF\u03B1',
        '\u03A3\u03B5\u03B9\u03C1\u03AC',
        '\u0392\u03B9\u03B2\u03BB\u03AF\u03BF',
      ]
    > &
      Schema.Attribute.Required;
    poster: Schema.Attribute.Media<'images'>;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    whereToFind: Schema.Attribute.String;
    year: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 2100;
          min: 1800;
        },
        number
      >;
  };
}

export interface SectionsCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_cards';
  info: {
    description: '\u039C\u03AF\u03B1 \u03BA\u03AC\u03C1\u03C4\u03B1 \u03BC\u03B5 \u03B5\u03B9\u03BA\u03BF\u03BD\u03AF\u03B4\u03B9\u03BF, \u03C4\u03AF\u03C4\u03BB\u03BF, \u03C3\u03CD\u03BD\u03C4\u03BF\u03BC\u03BF \u03BA\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF \u03BA\u03B1\u03B9 \u03C0\u03C1\u03BF\u03B1\u03B9\u03C1\u03B5\u03C4\u03B9\u03BA\u03CC \u03C3\u03CD\u03BD\u03B4\u03B5\u03C3\u03BC\u03BF';
    displayName: '\u039A\u03AC\u03C1\u03C4\u03B1';
    icon: 'apps';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['pen', 'book', 'notebook', 'camera', 'film', 'heart']
    > &
      Schema.Attribute.DefaultTo<'pen'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SectionsCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_grids';
  info: {
    description: '\u03A4\u03AF\u03C4\u03BB\u03BF\u03C2 \u03BA\u03B1\u03B9 \u03C0\u03BB\u03AD\u03B3\u03BC\u03B1 \u03B1\u03C0\u03CC \u03BA\u03AC\u03C1\u03C4\u03B5\u03C2 (\u03C0.\u03C7. \u00AB\u03A4\u03B9 \u03B8\u03B1 \u03B2\u03C1\u03B5\u03B9\u03C2 \u03B5\u03B4\u03CE\u00BB)';
    displayName: '\u039A\u03AC\u03C1\u03C4\u03B5\u03C2';
    icon: 'grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.card', true>;
    kicker: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_ctas';
  info: {
    description: '\u039A\u03B5\u03BD\u03C4\u03C1\u03B1\u03C1\u03B9\u03C3\u03BC\u03AD\u03BD\u03BF\u03C2 \u03C4\u03AF\u03C4\u03BB\u03BF\u03C2, \u03BA\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF \u03BA\u03B1\u03B9 \u03BC\u03AD\u03C7\u03C1\u03B9 \u03B4\u03CD\u03BF \u03BA\u03BF\u03C5\u03BC\u03C0\u03B9\u03AC \u03C3\u03C4\u03BF \u03BA\u03AC\u03C4\u03C9 \u03BC\u03AD\u03C1\u03BF\u03C2 \u03C4\u03B7\u03C2 \u03C3\u03B5\u03BB\u03AF\u03B4\u03B1\u03C2';
    displayName: '\u039A\u03AC\u03BB\u03B5\u03C3\u03BC\u03B1 (CTA)';
    icon: 'cursor';
  };
  attributes: {
    primaryLabel: Schema.Attribute.String;
    primaryUrl: Schema.Attribute.String;
    secondaryLabel: Schema.Attribute.String;
    secondaryUrl: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCurrentlyWidget extends Struct.ComponentSchema {
  collectionName: 'components_sections_currently_widgets';
  info: {
    description: '\u0395\u03BC\u03C6\u03B1\u03BD\u03AF\u03B6\u03B5\u03B9 \u03C4\u03BF widget \u00AB\u0391\u03C5\u03C4\u03AE \u03C4\u03B7 \u03C3\u03C4\u03B9\u03B3\u03BC\u03AE\u00BB. \u03A4\u03B1 \u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1 \u03C4\u03BF\u03C5 \u03B1\u03BB\u03BB\u03AC\u03B6\u03BF\u03C5\u03BD \u03B1\u03C0\u03CC \u03C4\u03BF \u00AB\u0391\u03C5\u03C4\u03AE \u03C4\u03B7 \u03C3\u03C4\u03B9\u03B3\u03BC\u03AE\u00BB \u03C3\u03C4\u03BF \u03BC\u03B5\u03BD\u03BF\u03CD, \u03CC\u03C7\u03B9 \u03B5\u03B4\u03CE';
    displayName: '\u0391\u03C5\u03C4\u03AE \u03C4\u03B7 \u03C3\u03C4\u03B9\u03B3\u03BC\u03AE (widget)';
    icon: 'heart';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: '\u039C\u03B5\u03B3\u03AC\u03BB\u03B7 \u03B5\u03B9\u03C3\u03B1\u03B3\u03C9\u03B3\u03AE \u03C3\u03C4\u03B7\u03BD \u03BA\u03BF\u03C1\u03C5\u03C6\u03AE \u03C4\u03B7\u03C2 \u03C3\u03B5\u03BB\u03AF\u03B4\u03B1\u03C2: \u03C4\u03AF\u03C4\u03BB\u03BF\u03C2, \u03C5\u03C0\u03CC\u03C4\u03B9\u03C4\u03BB\u03BF\u03C2, \u03BA\u03BF\u03C5\u03BC\u03C0\u03B9\u03AC \u03BA\u03B1\u03B9 \u03B5\u03B9\u03BA\u03CC\u03BD\u03B1';
    displayName: '\u0395\u03B9\u03C3\u03B1\u03B3\u03C9\u03B3\u03AE (Hero)';
    icon: 'layout';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    kicker: Schema.Attribute.String;
    primaryLabel: Schema.Attribute.String;
    primaryUrl: Schema.Attribute.String;
    secondaryLabel: Schema.Attribute.String;
    secondaryUrl: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsStory extends Struct.ComponentSchema {
  collectionName: 'components_sections_stories';
  info: {
    description: '\u039A\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF \u03BC\u03B5 \u03C4\u03AF\u03C4\u03BB\u03BF \u03BA\u03B1\u03B9, \u03C0\u03C1\u03BF\u03B1\u03B9\u03C1\u03B5\u03C4\u03B9\u03BA\u03AC, \u03AD\u03BD\u03B1 \u03B1\u03C0\u03CC\u03C6\u03B8\u03B5\u03B3\u03BC\u03B1 \u03C3\u03C4\u03BF \u03C1\u03BF\u03B6 \u03BA\u03BF\u03C5\u03C4\u03AF \u03B4\u03AF\u03C0\u03BB\u03B1 \u03C4\u03BF\u03C5';
    displayName: '\u0399\u03C3\u03C4\u03BF\u03C1\u03AF\u03B1 (\u03BA\u03B5\u03AF\u03BC\u03B5\u03BD\u03BF \u03BC\u03B5 \u03B1\u03C0\u03CC\u03C6\u03B8\u03B5\u03B3\u03BC\u03B1)';
    icon: 'feather';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    kicker: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    quoteLabel: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface WidgetsCurrentlyItem extends Struct.ComponentSchema {
  collectionName: 'components_widgets_currently_items';
  info: {
    description: '\u039C\u03AF\u03B1 \u03B3\u03C1\u03B1\u03BC\u03BC\u03AE \u03C4\u03BF\u03C5 widget: \u03C4\u03B9 \u03BA\u03AC\u03BD\u03C9 (\u03C4\u03CD\u03C0\u03BF\u03C2) \u03BA\u03B1\u03B9 \u03BF \u03C4\u03AF\u03C4\u03BB\u03BF\u03C2';
    displayName: '\u0393\u03C1\u03B1\u03BC\u03BC\u03AE \u00AB\u0391\u03C5\u03C4\u03AE \u03C4\u03B7 \u03C3\u03C4\u03B9\u03B3\u03BC\u03AE\u00BB';
    icon: 'heart';
  };
  attributes: {
    kind: Schema.Attribute.Enumeration<
      ['reading', 'watching', 'listening', 'writing', 'playing']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'reading'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blocks.divider': BlocksDivider;
      'blocks.gallery': BlocksGallery;
      'blocks.image': BlocksImage;
      'blocks.instagram': BlocksInstagram;
      'blocks.quote': BlocksQuote;
      'blocks.recipe': BlocksRecipe;
      'blocks.related-article': BlocksRelatedArticle;
      'blocks.spotify': BlocksSpotify;
      'blocks.text': BlocksText;
      'blocks.youtube': BlocksYoutube;
      'blog.review-card': BlogReviewCard;
      'sections.card': SectionsCard;
      'sections.card-grid': SectionsCardGrid;
      'sections.cta': SectionsCta;
      'sections.currently-widget': SectionsCurrentlyWidget;
      'sections.hero': SectionsHero;
      'sections.story': SectionsStory;
      'widgets.currently-item': WidgetsCurrentlyItem;
    }
  }
}
