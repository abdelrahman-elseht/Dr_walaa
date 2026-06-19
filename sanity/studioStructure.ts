import type { StructureResolver } from "sanity/structure";

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem()
    .title(title)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("محتوى العيادة")
    .items([
      singleton(S, "siteSettings", "إعدادات الموقع"),
      singleton(S, "doctor", "بيانات الطبيب"),
      singleton(S, "clinicSettings", "بيانات العيادة"),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !["siteSettings", "doctor", "clinicSettings"].includes(item.getId() || "")
      )
    ]);
