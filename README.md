# Product Listing Page

A responsive product listing page built with Next.js, React, and TypeScript. Product data comes from the [Fake Store API](https://fakestoreapi.com/).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to validate the project.

## Implementation

- Client-side product loading, category filtering, and `IntersectionObserver`-based incremental display.
- Responsive product grid with reusable product tiles.
- Rich content is configured in `app/config/richContent.ts`. Change `afterRow` there to reposition a banner; rich component types are registered in `app/components/rich-content/RichContentRenderer.tsx`.

## AI tools and validation

Used GitHub Copilot in VS Code for requirement breakdown, implementation, and iteration. Validated with ESLint, a production build, and browser checks covering filtering, incremental loading, responsive layouts, rich-content placement, API failure/retry, and empty results.

## Known limitations

- Add to Cart is presentational; there is no cart functionality.
- The app fetches the complete, finite Fake Store catalog in the browser. Infinite scrolling reveals the fetched products progressively; it does not request additional API pages.
- Category options are derived from product data. The rich-content registry currently contains only the promotional banner.
- No automated test suite is included.

## Recording checklist

Record the development session continuously with screen and microphone. In the final five minutes, demonstrate filtering and scrolling, move the banner by editing `afterRow`, explain the component registry, and discuss limitations.
