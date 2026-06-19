import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const tagByType: Record<string, string[]> = {
  siteSettings: ["settings"],
  doctor: ["doctor"],
  clinicSettings: ["clinic"],
  service: ["services"],
  certificate: ["certificates"],
  testimonial: ["testimonials"],
  faq: ["faqs"],
  article: ["articles"]
};

export async function POST(request: Request) {
  const secret = request.headers.get("x-sanity-secret") || new URL(request.url).searchParams.get("secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as { _type?: string; slug?: { current?: string } };
  const tags = body._type ? tagByType[body._type] || [] : [];
  const paths = ["/"];

  tags.forEach((tag) => revalidateTag(tag));
  revalidatePath("/");
  if (body._type === "service") {
    revalidatePath("/services");
    paths.push("/services");
    if (body.slug?.current) {
      const detailPath = `/services/${body.slug.current}`;
      revalidatePath(detailPath);
      paths.push(detailPath);
    }
  }
  if (body._type === "article") {
    revalidatePath("/articles");
    paths.push("/articles");
    if (body.slug?.current) {
      const detailPath = `/articles/${body.slug.current}`;
      revalidatePath(detailPath);
      paths.push(detailPath);
    }
  }
  if (body._type === "certificate") {
    revalidatePath("/certificates");
    paths.push("/certificates");
  }

  return NextResponse.json({ ok: true, tags, paths });
}
