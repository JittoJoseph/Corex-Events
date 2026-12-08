"use client";

/**
 * Sanity Studio config. The Studio is served by this Next.js app at /studio.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { SETTINGS_ID, structure } from "./src/sanity/structure";
import { CopyFestAction } from "./src/sanity/actions/copyFest";
import { MakeLiveAction, OpenOnWebsiteAction } from "./src/sanity/actions/festActions";

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Tech Fest CMS",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure, title: "Content" }), visionTool({ defaultApiVersion: apiVersion })],
  // Keep the top bar simple for editors: only "Content". Admins also get Releases and the Vision query tool.
  tools: (prev, { currentUser }) =>
    currentUser?.roles.some((role) => role.name === "administrator")
      ? prev
      : prev.filter((tool) => tool.name === "structure"),
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      // Default "new event": attach it to the most recently created fest.
      ...prev.filter((t) => t.id !== "event"),
      {
        id: "event",
        title: "Event",
        schemaType: "event",
        value: async (_params: unknown, { getClient }: { getClient: (o: { apiVersion: string }) => { fetch: <T>(q: string) => Promise<T> } }) => {
          const festId = await getClient({ apiVersion }).fetch<string | null>(
            `*[_type == "fest" && !(_id in path("drafts.**"))] | order(_createdAt desc)[0]._id`,
          );
          return festId ? { fest: { _type: "reference", _ref: festId } } : {};
        },
      },
      {
        id: "event-in-fest",
        title: "Event",
        schemaType: "event",
        parameters: [{ name: "festId", type: "string" }],
        value: ({ festId }: { festId: string }) => ({ fest: { _type: "reference", _ref: festId } }),
      },
    ],
  },
  document: {
    // Only fests and events can be created from the global "+ Create" menu.
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global"
        ? prev.filter((t) => t.templateId === "fest" || t.templateId === "event")
        : prev.filter((t) => t.templateId !== "siteSettings"),
    actions: (prev, { schemaType, documentId }) => {
      if (schemaType === "siteSettings" || documentId === SETTINGS_ID) {
        return prev.filter(({ action }) => action && SINGLETON_ACTIONS.has(action));
      }
      if (schemaType === "fest") {
        // "Copy as new fest" replaces the built-in Duplicate, which would copy the fest without its events.
        const rest = prev.filter(({ action }) => action !== "duplicate");
        return [...rest, MakeLiveAction, OpenOnWebsiteAction, CopyFestAction];
      }
      return prev;
    },
  },
});
