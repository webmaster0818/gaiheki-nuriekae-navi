import type { Metadata } from "next";
import { OG_DEFAULT } from "@/lib/og";
import Link from "next/link";
import { notFound } from "next/navigation";
import reviewsData from "@/data/reviews.json";
import Breadcrumb from "@/components/Breadcrumb";
import { MERGED_REVIEW_SLUGS } from "@/lib/reviewLinks";
import vendorShops from "@/data/vendor-shops.json";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return reviewsData.filter((r) => !MERGED_REVIEW_SLUGS.has(r.slug)).map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = reviewsData.find((x) => x.slug === slug);
  if (!r) return {};
  const url = `https://gaiheki-nuriekae-navi.com/review/${r.slug}/`;
  return {
    title: r.title,
    description: r.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: r.title, description: r.metaDescription, url, type: "article", images: [OG_DEFAULT] },
    twitter: { card: "summary_large_image", images: [OG_DEFAULT] },
  };
}

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const r = reviewsData.find((x) => x.slug === slug) as any;
  if (!r || MERGED_REVIEW_SLUGS.has(slug)) notFound();

  const rating = r.ratingBlock; // optional (Google rating)
  // 口コミが1件も無いページでは「口コミ・評判」を名乗らない（2026-11-03 trust-audit C5）
  const hasReviews = r.reviews.length > 0;
  const strengthsHeading = hasReviews ? "口コミからわかる強み・特徴" : "サービスの特徴";

  const toc = [
    { id: "basic", label: `${r.companyName}とは（運営会社・基本情報）` },
    { id: "reviews", label: r.reviewsHeading },
    { id: "strengths", label: strengthsHeading },
    { id: "cautions", label: "利用前の注意点" },
    { id: "recommended", label: "おすすめできる方" },
    { id: "faq", label: "よくある質問" },
    { id: "summary", label: "まとめ" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: r.title,
        description: r.metaDescription,
        image: `https://gaiheki-nuriekae-navi.com${r.heroImage}`,
        dateModified: r.dateModified ?? "2026-06-16",
        author: { "@type": "Organization", name: "外壁ぬりかえナビ" },
        publisher: { "@type": "Organization", name: "外壁ぬりかえナビ", url: "https://gaiheki-nuriekae-navi.com/" },
        mainEntityOfPage: `https://gaiheki-nuriekae-navi.com/review/${r.slug}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: r.faqs.map((f: any) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Breadcrumb items={[{ label: "口コミ・評判", href: "/review/" }, { label: r.companyName }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">{hasReviews ? "業者の口コミ・評判" : "業者の基本情報"}</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{r.title}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={r.dateModified ?? "2026-06-16"}>最終更新：{r.updatedAt}</time>
          <span className="w-px h-3 bg-border" />
          <span>外壁ぬりかえナビ編集部</span>
        </div>
        <figure className="mb-6">
          <img src={r.heroImage} alt={r.heroAlt} width={1200} height={630}
            className="w-full rounded-2xl border border-border object-cover aspect-[1200/630]" />
        </figure>
        <p className="text-[15px] leading-8 text-text-secondary">{r.lead}</p>
      </header>

      {/* Google rating callout (only when a Google rating exists) */}
      {rating && (
        <div className="my-8 rounded-2xl border border-border bg-surface p-5 sm:p-6 flex items-center gap-5 flex-wrap">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary leading-none">{rating.rating}</div>
            <div className="mt-1 text-warning text-sm" aria-label={`評価${rating.rating}`}>{"★".repeat(Math.floor(rating.rating))}<span className="text-border">{"★".repeat(5 - Math.floor(rating.rating))}</span></div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm text-text-secondary leading-6">
              <a href={rating.mapsUri} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{rating.sourceLabel}</a>
              での評価です。口コミ {rating.reviewCount} 件の平均です（{rating.fetchedAt}時点）。本記事の口コミは、Googleマップに実際に投稿された口コミの抜粋です。
            </p>
          </div>
        </div>
      )}

      {/* TOC */}
      <nav className="mb-10 rounded-2xl border border-border bg-surface-alt p-5">
        <p className="font-bold text-text-primary mb-3 text-sm">目次</p>
        <ol className="space-y-2 text-sm list-decimal list-inside marker:text-text-muted">
          {toc.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="text-primary hover:underline">{t.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Basic info */}
      <section id="basic" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{r.companyName}とは（運営会社・基本情報）</h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">{r.basicLead}</p>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {r.basicInfo.map((i: any, idx: number) => (
                <tr key={i.label} className={idx % 2 ? "bg-surface-alt" : "bg-surface"}>
                  <th className="text-left align-top font-semibold text-text-primary px-4 py-3 w-32 whitespace-nowrap">{i.label}</th>
                  <td className="px-4 py-3 text-text-secondary leading-7">{i.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-text-muted break-words">{r.infoSource}</p>
      </section>

      {/* Reviews / testimonials */}
      <section id="reviews" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{r.reviewsHeading}</h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-6">{r.reviewsIntro}</p>
        {r.reviews.length > 0 ? (
          <div className="space-y-4">
            {r.reviews.map((rv: any, i: number) => (
              <figure key={i} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between mb-2 gap-3">
                  <figcaption className="text-sm font-semibold text-text-primary">{rv.author}</figcaption>
                  {rv.rating ? (
                    <span className="text-warning text-sm" aria-label={`評価${rv.rating}`}>{"★".repeat(rv.rating)}<span className="text-border">{"★".repeat(5 - rv.rating)}</span></span>
                  ) : null}
                </div>
                <blockquote className="text-[15px] leading-8 text-text-secondary">「{rv.excerpt}」</blockquote>
                {rv.sourceUrl && (
                  <a href={rv.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-primary underline">出典（公式サイト）</a>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface-alt p-5 text-[15px] leading-8 text-text-secondary">
            {r.reviewsEmptyNote}
          </div>
        )}
        <p className="mt-4 text-xs text-text-muted">{r.reviewsSourceNote}</p>

        <figure className="mt-8">
          <img src={r.subImage} alt={r.subAlt} width={1200} height={630}
            className="w-full rounded-2xl border border-border object-cover aspect-[1200/630]" />
          <figcaption className="mt-2 text-xs text-text-muted text-center">外壁塗装は塗料（シリコン・フッ素・無機等）や下地の状態によって耐用年数や費用が異なります。</figcaption>
        </figure>
      </section>

      {/* Strengths */}
      <section id="strengths" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{strengthsHeading}</h2>
        <div className="space-y-5">
          {r.strengths.map((s: any, i: number) => (
            <div key={i}>
              <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
                <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.h}</span>
              </h3>
              <p className="text-[15px] leading-8 text-text-secondary pl-7">{s.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cautions */}
      <section id="cautions" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">利用前の注意点</h2>
        <div className="space-y-4">
          {r.cautions.map((c: any, i: number) => (
            <div key={i} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{c.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{c.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section id="recommended" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">おすすめできる方</h2>
        <ul className="space-y-3">
          {r.recommended.map((x: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-[15px] leading-8 text-text-secondary">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">よくある質問</h2>
        <div className="space-y-4">
          {r.faqs.map((f: any, i: number) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Summary */}
      <section id="summary" className="scroll-mt-20 mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">まとめ</h2>
        <p className="text-[15px] leading-8 text-text-secondary">{r.summary}</p>
      </section>

      {(slug === "gaiso" || slug === "protimes") && (
        <p className="mb-10 text-sm leading-7 text-text-secondary">
          ガイソーとプロタイムズの運営形態・保証・診断・塗料の違いは、
          <Link href="/compare/gaiso-vs-protimes/" className="text-primary hover:underline">ガイソーとプロタイムズの比較ページ</Link>
          で公式サイトの記載をもとに整理しています。
        </p>
      )}

      {slug === "reshop-navi" && (
        <div className="mb-10 text-sm leading-7 text-text-secondary">
          <p className="mb-2 font-bold">申し込む前にあわせて確認できるページ</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/company/reshop-navi/" className="text-primary hover:underline">リショップナビ外壁塗装の運営会社と紹介の仕組み</Link></li>
            <li><Link href="/review/gaiheki-madoguchi/" className="text-primary hover:underline">同じ紹介サービスの「外壁塗装の窓口」の評判・口コミ</Link></li>
            <li><Link href="/guide/aimitsumori/" className="text-primary hover:underline">相見積もりの社数の目安と比較表の作り方</Link></li>
            <li><Link href="/guide/contractor-check/" className="text-primary hover:underline">紹介された会社の建設業許可・登録団体の調べ方</Link></li>
            <li><Link href="/guide/contract/" className="text-primary hover:underline">契約前に確認する見積書・契約書・約款</Link></li>
          </ul>
        </div>
      )}

      {/* 都道府県別の店舗数・加盟店数ページへの導線（2026-11-02） */}
      {vendorShops
        .filter((v) => v.slug === slug)
        .map((v) => (
          <p key={v.path} className="mb-10 text-sm leading-7 text-text-secondary">
            {v.name}の都道府県別の{v.countLabel}は、
            <Link href={`/company/${v.slug}/${v.path}/`} className="text-primary hover:underline">
              {v.path === "kameiten" ? `${v.name}の加盟店` : `${v.name}の店舗一覧`}
            </Link>
            のページで、公式サイトの記載をもとに整理しています。
          </p>
        ))}

      {/* CTA */}
      {r.officialUrl ? (
        <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
          <p className="text-sm text-text-secondary mb-4">公式サイトで対応エリアや見積もりの流れを確認できます。</p>
          <a href={r.officialUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-opacity">
            {r.companyName} 公式サイト
          </a>
          <p className="mt-3 text-xs text-text-muted">本ページにはPR（広告）を含む場合があります。掲載情報は{r.updatedAt}時点のものです。</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
          <p className="text-sm text-text-secondary">現在、公式サイトの稼働を確認できないため、リンクは掲載していません。最新の提供状況は、ご自身でもご確認ください。</p>
          <p className="mt-3 text-xs text-text-muted">掲載情報は{r.updatedAt}時点のものです。</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <Link href="/review/" className="text-primary hover:underline">他の業者の口コミ・評判</Link>
        <Link href="/ranking/" className="text-primary hover:underline">外壁塗装業者ランキング</Link>
      </div>
      <p className="text-center text-xs text-gray-500 py-4">本サイトはプロモーション(PR)を含みます。</p>
    </article>
  );
}
