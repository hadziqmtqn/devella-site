import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { ObsidianPicture } from './obsidian-picture';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ObsidianPicture,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
