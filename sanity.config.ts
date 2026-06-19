import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { schemaTypes } from "@/sanity/schemas";
import { structure } from "@/sanity/studioStructure";

export default defineConfig({
  name: "dr_walaa_clinic",
  title: "عيادة د/ ولاء",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })]
});
