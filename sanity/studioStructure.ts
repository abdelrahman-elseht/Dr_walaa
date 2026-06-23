import type { StructureResolver } from "sanity/structure";

const repeatableDocuments = [
  { type: "service", title: "الخدمات" },
  { type: "certificate", title: "الشهادات" },
  { type: "testimonial", title: "آراء المرضى" },
  { type: "faq", title: "الأسئلة الشائعة" },
  { type: "article", title: "المقالات" }
];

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
      ...repeatableDocuments.map(({ type, title }) => S.documentTypeListItem(type).title(title))
    ]);
