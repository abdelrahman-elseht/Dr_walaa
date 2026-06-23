import { visionTool } from "@sanity/vision";
import { defineConfig, type DocumentActionComponent } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { schemaTypes } from "@/sanity/schemas";
import { structure } from "@/sanity/studioStructure";

const singletonTypes = new Set(["siteSettings", "doctor", "clinicSettings"]);
const unsafeSingletonActions = new Set(["delete", "duplicate", "unpublish"]);

export default defineConfig({
  name: "dr_walaa_clinic",
  title: "عيادة د/ ولاء",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => !singletonTypes.has(template.schemaType))
  },
  document: {
    actions: (actions, context) => {
      if (!singletonTypes.has(context.schemaType)) {
        return actions;
      }

      return actions.filter(
        (action: DocumentActionComponent) =>
          !action.action || !unsafeSingletonActions.has(action.action)
      );
    }
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })]
});
