import { defineArrayMember, defineField, defineType } from "sanity";

export const doctor = defineType({
  name: "doctor",
  title: "بيانات الطبيب",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "images", title: "الصور" },
    { name: "seo", title: "تحسين محركات البحث" }
  ],
  fields: [
    defineField({
      name: "name",
      title: "الاسم",
      type: "string",
      group: "basic",
      description: "اسم الطبيب كما سيظهر في الصفحة الرئيسية والعنوان.",
      validation: (Rule) => Rule.required().error("اسم الطبيب مطلوب.")
    }),
    defineField({
      name: "title",
      title: "اللقب/التخصص",
      type: "string",
      group: "basic",
      description: "مثال: استشاري أول أمراض الصدر والحساسية والجهاز التنفسي.",
      validation: (Rule) => Rule.required().error("لقب الطبيب أو التخصص مطلوب.")
    }),
    defineField({
      name: "shortBio",
      title: "نبذة قصيرة",
      type: "text",
      rows: 3,
      group: "basic",
      description: "تظهر في الصفحة الرئيسية. اجعلها مختصرة ومطمئنة دون وعود علاجية.",
      validation: (Rule) =>
        Rule.required()
          .error("النبذة القصيرة مطلوبة.")
          .max(280)
          .warning("النبذة طويلة وقد تؤثر على شكل الصفحة.")
    }),
    defineField({
      name: "longBio",
      title: "نبذة طويلة",
      type: "text",
      rows: 6,
      group: "basic",
      description: "نبذة أوسع عن الخبرة وطريقة الرعاية. لا تضف بيانات مرضى أو حالات خاصة."
    }),
    defineField({
      name: "experienceYears",
      title: "سنوات الخبرة",
      type: "number",
      group: "basic",
      validation: (Rule) => Rule.min(0).integer().warning("استخدم رقماً صحيحاً لسنوات الخبرة.")
    }),
    defineField({ name: "degree", title: "الدرجة العلمية", type: "string", group: "basic" }),
    defineField({
      name: "credentials",
      title: "الاعتمادات",
      type: "array",
      group: "basic",
      description: "نقاط قصيرة مثل الدرجة العلمية أو العضويات المهنية.",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "photo",
      title: "صورة الطبيب",
      type: "image",
      group: "images",
      description: "اختيارية في القالب الحالي. استخدم صورة مهنية واضحة عند توفر أصل حقيقي.",
      options: { hotspot: true }
    }),
    defineField({
      name: "heroImage",
      title: "صورة الهيرو",
      type: "image",
      group: "images",
      description:
        "الصورة الرئيسية في أول الصفحة. يمكن تركها فارغة لاستخدام الصورة الاحتياطية المجهولة.",
      options: { hotspot: true }
    }),
    defineField({
      name: "specialtyKeywords",
      title: "كلمات التخصص",
      type: "array",
      group: "seo",
      description: "كلمات تخصصية تساعد في SEO مثل الربو، الحساسية، وظائف الرئة.",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" })
  ],
  preview: {
    select: { title: "name", subtitle: "title", media: "photo" },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "بيانات الطبيب",
        subtitle: subtitle || "وثيقة واحدة فقط لبيانات الطبيب",
        media
      };
    }
  }
});
