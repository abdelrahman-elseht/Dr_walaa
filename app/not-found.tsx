import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section page-section">
      <div className="container narrow">
        <h1 className="section-title">الصفحة غير موجودة</h1>
        <p className="section-intro">الرابط الذي طلبته غير متاح حالياً.</p>
        <Link className="btn btn--primary" href="/">العودة للرئيسية</Link>
      </div>
    </section>
  );
}
