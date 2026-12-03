import type { Component } from "solid-js";
import type { JSX } from "@solidjs/web";

export type MDXComponents = {
  [Tag in keyof JSX.IntrinsicElements]?: Component<JSX.IntrinsicElements[Tag]>;
} & Record<string, Component<any> | undefined>;

export type MDXContent = Component<{ components?: MDXComponents }>;
