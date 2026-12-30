import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import paints from "@/data/paints.json";
import paintMakers from "@/data/paint-makers.json";
import paintProducts from "@/data/paint-products.json";
import RelatedGuides, { GUIDES } from "@/components/RelatedGuides";
import { topicDocs } from "@/lib/topicDocs";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return paints.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paint = paints.find((p) => p.slug === slug);
  if (!paint) return {};
  return {
    title: `${paint.title}【2026年版】`,
    description: paint.description,
    alternates: { canonical: `/paint/${paint.slug}/` },
  };
}

export default async function PaintPage({ params }: Props) {
  const { slug } = await params;
  const paint = paints.find((p) => p.slug === slug);
  if (!paint) return notFound();

  const otherPaints = paints.filter((p) => p.slug !== slug);

  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <Breadcrumb
          items={[
            { label: "塗料ガイド", href: "/paint/comparison/" },
            { label: paint.title },
          ]}
        />

        <h1 className="mt-4 text-2xl md:text-3xl font-bold text-[var(--color-text)] leading-tight">
          {paint.title}
        </h1>
        <p className="mt-3 text-[var(--color-text-sub)] leading-relaxed">{paint.description}</p>

        {/* Key specs */}
        {slug !== "comparison" && (
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-[var(--color-primary-light)] rounded-xl p-4 text-center">
              <div className="text-xs text-[var(--color-primary)] font-medium mb-1">耐用年数の目安</div>
              <div className="text-xl font-bold text-[var(--color-primary)]">{paint.durability || "製品の資料で確認"}</div>
            </div>
            <div className="bg-[var(--color-secondary-light)] rounded-xl p-4 text-center">
              <div className="text-xs text-[var(--color-secondary-dark)] font-medium mb-1">塗装単価の目安</div>
              <div className="text-lg font-bold text-[var(--color-secondary-dark)]">{paint.costPerSqm}</div>
            </div>
          </div>
        )}

        {/* Comparison table for comparison page */}
        {"comparisonTable" in paint && paint.comparisonTable && (
          <div className="mt-6">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">4種類の塗料を比較</h2>
            <div className="table-wrapper rounded-xl border border-[var(--color-border)] overflow-hidden">
              <table className="comparison-table w-full">
                <thead>
                  <tr>
                    <th>塗料の種類</th>
                    <th>耐用年数</th>
                    <th>塗装単価</th>
                    <th>特徴</th>
                    <th>適している用途</th>
                  </tr>
                </thead>
                <tbody>
                  {paint.comparisonTable.map((row) => (
                    <tr key={row.type}>
                      <td className="font-medium">{row.type}</td>
                      <td>{row.durability}</td>
                      <td>{row.costPerSqm}</td>
                      <td>{row.feature}</td>
                      <td>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        <p className="mt-2 text-xs text-[var(--color-text-muted)]">
          出典：耐用年数と塗装単価の目安は、外壁塗装の窓口「
          <a href="https://gaiheki-madoguchi.com/articles/2693" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">2026年外壁塗装の価格表</a>
          」の塗料別の価格表によります（下塗り・中塗り・上塗りの材料費と施工費を含む税込の金額・2026年8月時点。2026年12月30日確認）。セラミック塗料の耐用年数と単価は、この価格表に載っていないため記載していません。
        </p>

        {["silicon", "fluorine", "urethane"].includes(slug) && (
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            耐候性塗料の等級は、国土交通省「
            <a href="https://www.mlit.go.jp/gobuild/content/001888823.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">公共建築改修工事標準仕様書（建築工事編）令和7年版</a>
            」（PDF）表4.5.2・4.5.3・表7.8.3によります（2026年12月30日確認）。官庁の建物の工事に使う基準で、市販の塗料がすべてこの等級にあてはまるわけではありません。
          </p>
        )}

        {slug === "comparison" && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">国土交通省の仕様書にある塗料の区分</h2>
            <p className="text-sm text-[var(--color-text-sub)] leading-relaxed">
              国の建物の改修に使う「公共建築改修工事標準仕様書（建築工事編）令和7年版」は、コンクリートなどの屋外の面に塗る耐候性塗料の上塗り（JIS K 5658「建築用耐候性上塗り塗料」）を、主な原料で3つの等級に分けています。
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-sub)] list-disc pl-5">
              <li><strong>1級</strong>：主な原料がふっ素樹脂（工事の種別はA種）</li>
              <li><strong>2級</strong>：主な原料がシリコーン樹脂（工事の種別はB種）</li>
              <li><strong>3級</strong>：主な原料がポリウレタン樹脂（工事の種別はC種）</li>
            </ul>
            <p className="mt-4 text-sm text-[var(--color-text-sub)] leading-relaxed">
              どの等級も、下地調整のあとに下塗り・中塗り・上塗りの順で塗り、塗付け量は下塗り0.08kg/㎡、中塗り0.14kg/㎡、上塗り0.10kg/㎡です。中塗りには、上塗りの樹脂に対応した塗料が決められています。
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-sub)] leading-relaxed">
              凹凸のある仕上塗材（複層仕上塗材・可とう形改修塗材）の上塗材は、同じ仕様書でアクリル系、シリカ系、ポリウレタン系、アクリルシリコン系、ふっ素系に分かれています。どちらの区分にも「セラミック」はありません。セラミック塗料の見積もりを受けたときは、上塗りの樹脂が何系かを業者に確認すると、ほかの塗料と比べやすくなります。
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-sub)] leading-relaxed">
              この仕様書は国の建物の工事に使うもので、住宅の塗装工事に義務づけられたものではありません。
            </p>
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">
              出典：国土交通省「
              <a href="https://www.mlit.go.jp/gobuild/content/001888823.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">公共建築改修工事標準仕様書（建築工事編）令和7年版</a>
              」（PDF）表4.5.2・表7.8.3をもとに当サイトが要約（2026年12月30日確認）
            </p>
          </section>
        )}
        {slug === "ceramic" && (
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            出典：遮熱塗料の計算値は、環境省 環境技術実証事業「
            <a href="https://www.env.go.jp/policy/etv/pdf/list/h25/051-1321a.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">実証番号051-1321 概要版</a>
            」（PDF）によります（2026年12月30日確認）。遮熱と断熱の違いは「
            <Link href="/paint/insulation/" className="text-[var(--color-primary)] hover:underline">断熱塗料と遮熱塗料の違い</Link>
            」、助成の条件は「
            <Link href="/paint/heat-shield/" className="text-[var(--color-primary)] hover:underline">遮熱塗料</Link>
            」のページに掲載しています。
          </p>
        )}

        {/* Pros/Cons */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-green-200 p-5">
            <h3 className="font-bold text-[var(--color-accent)] mb-4">メリット</h3>
            <ul className="space-y-2">
              {paint.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-sub)]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-accent)" strokeWidth="2" className="flex-shrink-0 mt-0.5" aria-hidden="true">
                    <path d="M3.5 8.5L6.5 11.5L12.5 5.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-5">
            <h3 className="font-bold text-[var(--color-danger)] mb-4">デメリット・注意点</h3>
            <ul className="space-y-2">
              {paint.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-sub)]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--color-danger)" strokeWidth="2" className="flex-shrink-0 mt-0.5" aria-hidden="true">
                    <path d="M5 5L11 11M11 5L5 11" strokeLinecap="round"/>
                  </svg>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recommended for */}
        <div className="mt-6 p-4 bg-[var(--color-accent-light)] rounded-xl border border-[var(--color-accent)]">
          <h3 className="font-bold text-[var(--color-accent-dark)] mb-2">おすすめできる方</h3>
          <p className="text-sm text-[var(--color-text-sub)]">{paint.recommendedFor}</p>
        </div>

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">よくある質問</h2>
          <div className="space-y-4">
            {paint.faqs.map((faq, index) => (
              <details key={index} className="group border border-[var(--color-border)] rounded-xl overflow-hidden">
                <summary className="flex items-start justify-between gap-4 p-5 cursor-pointer hover:bg-[var(--color-bg)] font-medium text-[var(--color-text)] list-none">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs font-bold flex items-center justify-center">Q</span>
                    <span className="text-sm">{faq.q}</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 group-open:rotate-180 transition-transform" aria-hidden="true">
                    <path d="M4 6L8 10L12 6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </summary>
                <div className="px-5 pb-5 flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent-dark)] text-xs font-bold flex items-center justify-center">A</span>
                  <p className="text-[var(--color-text-sub)] text-sm leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <RelatedGuides items={[GUIDES.color, GUIDES.season, GUIDES.warranty]} />

        {/* CTA */}
        <div className="mt-10 p-6 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white rounded-2xl text-center">
          <h3 className="font-bold text-xl mb-2">塗料の選定に関する業者への相談</h3>
          <p className="text-white/80 text-sm mb-4">複数社に無料見積もりを依頼し、適した塗料をご確認ください</p>
          <Link
            href="/ranking/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-white font-bold rounded-xl transition-colors"
          >
            無料で業者を比較する
          </Link>
        </div>

        {/* Resin / function / wall material guides (data/topic-docs.json) */}
        <section className="mt-10">
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">塗料の種類・機能別、外壁材別のガイド</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {topicDocs
              .filter((d) => d.hub === "paint" || d.hub === "material")
              .map((d) => (
                <Link
                  key={d.path}
                  href={d.path}
                  className="p-3 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors text-sm text-[var(--color-text)]"
                >
                  {d.shortTitle}
                </Link>
              ))}
          </div>
        </section>

        {/* Maker / product pages */}
        <section className="mt-10">
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">メーカーの製品ページ</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              ...paintMakers.map((m) => ({ href: `/paint/maker/${m.slug}/`, label: m.crumb })),
              ...paintProducts.map((p) => ({ href: `/paint/product/${p.slug}/`, label: `${p.name}（${p.maker}）` })),
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="p-3 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors text-sm text-[var(--color-text)]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </section>

        {/* Other paints */}
        <section className="mt-10">
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">他の塗料との比較</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {otherPaints.map((p) => (
              <Link
                key={p.slug}
                href={`/paint/${p.slug}/`}
                className="p-3 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors text-center text-sm"
              >
                <div className="font-medium text-[var(--color-text)] text-xs leading-tight">{p.title.split("｜")[0]}</div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
