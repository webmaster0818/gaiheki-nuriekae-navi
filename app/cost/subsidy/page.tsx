import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumb from "@/components/Breadcrumb";
import wards from "@/data/subsidies-wards.json";

export const metadata: Metadata = {
  alternates: { canonical: "/cost/subsidy/" },
  title: "外壁塗装の助成金・補助金ガイド【2026年版】申請方法と注意点",
  description: "外壁塗装・屋根塗装が対象になる自治体の助成金・補助金を、30市区の公式サイトで確認しました。2026年12月25日までの確認で受付中で、12月29日時点でも受付期間内の7市区の補助率・上限額・締切と、塗料の条件、申請の時期を掲載しています。",
};

const nationalSubsidies = [
  {
    name: "みらいエコ住宅2026事業のリフォーム（国土交通省・受付終了）",
    amount: "40万〜100万円／戸",
    condition: "平成28年以前に新築された住宅で、外皮に面する開口部を有する居室において、事業が定める組み合わせの断熱改修（要件化工事）を行うこと。リフォームはすべての世帯が対象で、補助額は住宅の新築時期と工事内容によって異なりました。",
    note: "2026年12月31日で交付申請の受付を終了し、リフォームの追加受付は行わないとされています。外壁塗装は補助対象工事のメニュー（開口部・躯体の断熱改修、エコ住宅設備の設置など）に含まれていませんでした。リフォーム分の補助金申請額は、予算に対して34%でした（2027年1月1日午前0時時点）。",
  },
  {
    name: "先進的窓リノベ2026事業（環境省・受付終了）",
    amount: "最大100万円／戸",
    condition: "ガラス交換・内窓設置・外窓交換のいずれかの工事（ドア交換のみは申請の対象外）",
    note: "窓の断熱改修を対象とした事業で、2026年12月31日で交付申請の受付を終了しました。補助金申請額は予算に対して57%でした（2026年12月31日時点の概算値）。",
  },
  {
    name: "みらいエコ・ストック2027事業のリフォーム（国土交通省・環境省・予算案）",
    amount: "最大140万円／戸",
    condition: "省エネ基準相当の改修（住みつぐエコリフォーム）は、断熱等級4相当の開口部の断熱改修か、一次エネルギー消費量等級4相当の省エネ設備の改修のいずれかを行うこと。発注者の合計所得金額は2,000万円以下。2026年12月25日以降に着手し、2027年4月1日以降に完了する工事が対象となる予定です。",
    note: "令和9年度当初予算案に盛り込まれた事業で、国会で予算が成立することが前提です。公式サイトと詳細資料は準備中です。国土交通省の概要資料は、工事の例に開口部・躯体の断熱改修、省エネ設備の改修、構造躯体等の劣化対策に係る改修などを挙げていますが、外壁塗装の記載はありません。窓の断熱改修は、環境省の先進的窓リノベ2027事業（上限100万円／戸）が同じ予算案に盛り込まれています（いずれも2027年1月1日確認）。",
  },
];

// 受付状況は data/subsidies-wards.json の status をそのまま使う（個別ページと食い違わせない）。ここには受付状況を書かない
const wardDesc: Record<string, { part: string; desc: string; limit?: string }> = {
  "ota-ku": { part: "外壁・屋根", desc: "助成対象額の10%・上限20万円。遮熱塗料に限る要件はなし", limit: "事前申込は2027年1月29日まで" },
  "suginami-ku": { part: "外壁・屋根", desc: "高日射反射率塗装が対象経費の20%・合わせて上限15万円", limit: "2027年2月26日まで（工事と支払いの完了後に申請）" },
  "sumida-ku": { part: "屋根全体、または屋根全体と壁全面", desc: "遮熱塗装が工事費用の10%・戸建て上限15万円", limit: "2027年2月26日まで" },
  "katsushika-ku": { part: "外壁・屋根", desc: "高反射率塗装が屋根等又は壁で一律5万円、両方で10万円", limit: "2027年3月31日まで（着工4週間前までに事前協議）" },
  "kawagoe-shi": { part: "外壁・屋根", desc: "改修工事費用（税抜）の5%・限度額5万円", limit: "後期の受付は2026年12月28日で期限を過ぎました" },
  "minato-ku": { part: "屋根・屋上のみ", desc: "材料費の全額か面積×2千円の低い方・区民は上限30万円", limit: "2027年1月29日まで" },
  "shinjuku-ku": { part: "屋根・屋上のみ", desc: "高反射率塗装が1㎡あたり2,000円・上限20万円", limit: "第4期の受付期間は2027年1月12日〜3月12日（予算の上限に達した日で終了）" },
  "bunkyo-ku": { part: "屋根・屋上のみ", desc: "高日射反射率塗料が1㎡あたり2千円・上限40万円", limit: "設置日に応じた申請期間（予算に達し次第終了）" },
  "koto-ku": { part: "屋根・屋上・ベランダ", desc: "高反射率塗装が1㎡あたり1,000円・上限20万円", limit: "2027年3月15日まで" },
  "shinagawa-ku": { part: "外壁・屋根", desc: "遮熱性塗装、工事費用の10%・区民は上限20万円" },
  "adachi-ku": { part: "戸建ての遮熱塗装", desc: "補助対象経費の3分の1・上限5万円" },
  "setagaya-ku": { part: "屋根のみ", desc: "令和8年度は外壁塗装が対象外、屋根の高反射改修は1棟10万円" },
  "chiyoda-ku": { part: "屋上・壁面", desc: "高反射率塗料・熱交換塗料、対象経費の50%・上限50万円" },
  "kawaguchi-shi": { part: "外壁・屋根", desc: "工事費用の5%・上限10万円" },
  "koshigaya-shi": { part: "外壁・屋根", desc: "対象経費の20%・上限10万円" },
  "hachioji-shi": { part: "外壁・屋根", desc: "対象工事費の20%以内・上限5万円" },
  "maebashi-shi": { part: "外壁・屋根の改修", desc: "工事費用の3分の1以内・上限10万円" },
  "takasaki-shi": { part: "外壁・屋根", desc: "対象経費の30%・限度額20万円" },
  "nagasaki-shi": { part: "外壁・屋根", desc: "遮熱・断熱性能のある塗料、対象経費の20%・上限10万円" },
  "mito-shi": { part: "外壁・屋根", desc: "対象経費の10分の1・上限10万円" },
  "nishinomiya-shi": { part: "外壁・屋根", desc: "工事経費の10%・最高15万円" },
  "matsuyama-shi": { part: "外壁・屋根", desc: "補助対象工事の10%・上限20万円（加算あり）" },
  "sasebo-shi": { part: "外壁・屋根", desc: "断熱・遮熱効果のある塗料、対象工事費の5分の1・最大20万円" },
  "yamagata-shi": { part: "外壁・屋根", desc: "市補助タイプ（所得制限あり）、経費の50%・20万円限度" },
  "akita-shi": { part: "外壁・屋根", desc: "5万円（中心市街地の対象区域は10万円）" },
  "asahikawa-shi": { part: "外壁・屋根", desc: "維持保全型、100万円以上の工事で一律5万円" },
  "morioka-shi": { part: "外壁・屋根", desc: "6万円分の電子商品券" },
  "yokosuka-shi": { part: "外壁・屋根", desc: "65歳以上の方と同居が条件、一律10万円" },
  "tokushima-shi": { part: "外壁", desc: "区分Aは対象工事費の12%・上限12万円" },
  "yamaguchi-shi": { part: "外壁・屋根", desc: "工事金額の10%を商品券で支給" },
};

const order = Object.keys(wardDesc);
const listed = [...wards].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
const openWards = listed.filter((w) => w.status === "受付中");
const closedWards = listed.filter((w) => w.status === "受付終了");
// 期と期の間で受付が止まっている自治体（status に次の受付の時期を書く）
const betweenWards = listed.filter((w) => w.status !== "受付中" && w.status !== "受付終了");

const paintTypes = [
  {
    title: "塗装工事が対象で、塗料の種類を限る記載がない制度",
    desc: "大田区・川越市・高崎市・水戸市・松山市などは、対象工事に外壁や屋根の塗装を挙げています。大田区の助成対象工事一覧には、遮熱塗料に限る要件はありません。",
  },
  {
    title: "遮熱・断熱などの塗料だけが対象の制度",
    desc: "日射反射率（近赤外線領域）の基準は、杉並区・墨田区・江東区などが50%以上、港区が60%以上、葛飾区が70%以上です。長崎市と佐世保市は、遮熱・断熱の性能や効果のある塗料を条件にしています。同じ製品でも色によって反射率が変わるため、使う色の数値を塗料のカタログで確認します。",
  },
  {
    title: "塗装を対象外にしている制度",
    desc: "世田谷区は、令和8年度の補助で住宅の外壁塗装を対象外にしました。新潟市は公式サイトに「外壁や屋根の「塗装」に係る補助金はありません。」と記載しています。",
  },
];

const steps = [
  {
    step: "1",
    title: "お住まいの自治体の補助金を確認する",
    desc: "自治体の公式サイトや窓口で、対象工事の一覧に「外壁の塗装」「屋根の塗装」があるか、塗料の条件があるかを確認します。",
  },
  {
    step: "2",
    title: "条件に合う業者から見積もりを取る",
    desc: "施工業者に条件を付ける制度があります。大田区・品川区は区内の業者、越谷市は市内に本社又は本店がある業者の施工が条件です。見積もりを取る前に確認します。",
  },
  {
    step: "3",
    title: "契約・着工の前に、申請の時期を確認する",
    desc: "大田区・墨田区・川越市などは着工前の申請が必要で、先に着工すると対象外です。杉並区・新宿区・文京区は、工事と支払いが終わった後に申請します。",
  },
  {
    step: "4",
    title: "工事完了後に実績報告を行い、補助金を受領する",
    desc: "工事の完了後に、実績報告書・工事写真・領収書など自治体が指定する書類を提出します。施工前の写真を求める自治体もあるため、着工前に撮影しておきます。",
  },
];

const faqs = [
  {
    q: "屋根の塗装にも補助金はありますか？",
    a: "あります。港区・新宿区・文京区は屋根・屋上だけを対象に、高反射率塗料などの塗装を助成しています。大田区・杉並区・葛飾区・川越市は、外壁と屋根の両方が対象です。受付状況は、大田区・杉並区・葛飾区を2026年12月25日、港区・新宿区・文京区・川越市を12月22日に確認しました。川越市の後期の受付は12月28日で期限を過ぎました。",
  },
  {
    q: "外壁塗装のみで補助金を受けられますか？",
    a: "受けられる自治体があります。大田区・川越市・高崎市・水戸市などは、対象工事に外壁の塗装を挙げています。杉並区や葛飾区のように遮熱・高反射の塗料だけを対象にする自治体や、世田谷区（令和8年度）のように外壁塗装を対象外にする自治体もあります。",
  },
  {
    q: "補助金の申請を業者に任せても問題ありませんか？",
    a: "補助金申請に慣れた業者であれば任せることも可能です。自治体の補助金では施主（家主）本人が申請者となる場合があるため、申請内容を十分に確認することが重要です。書類の偽造や不正申請は補助金返還・罰則の対象になります。なお、2026年12月31日で受付を終えた国のみらいエコ住宅2026事業（リフォーム）と先進的窓リノベ2026事業は、登録された工事施工者等（住宅省エネ支援事業者）が交付申請を行う仕組みで、工事発注者が自ら申請することはできませんでした。",
  },
  {
    q: "確定申告（住宅ローン控除・リフォーム減税）は利用できますか？",
    a: "国税庁は、住宅ローン控除の対象になる増改築等として、増築・改築、建築基準法に規定する大規模の修繕・模様替え、一定の省エネ改修工事などを挙げており、「外壁塗装」という区分はありません。住宅ローンを使わない省エネ改修の控除は、居室の窓の改修工事、またはそれと併せて行う断熱工事が対象です（いずれも2026年12月15日に国税庁タックスアンサーで確認）。ご自身の工事が当てはまるかは、税務署または税理士にご確認ください。",
  },
];

export default function SubsidyPage() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <Breadcrumb
          items={[
            { label: "費用・相場", href: "/cost/price/" },
            { label: "助成金・補助金ガイド" },
          ]}
        />

        <h1 className="mt-4 text-2xl md:text-3xl font-bold text-[var(--color-text)]">
          外壁塗装・屋根塗装の助成金・補助金【2026年版】受付中の自治体と申請方法
        </h1>
        <p className="mt-2 text-xs text-[var(--color-text-muted)]">受付状況の最終確認：2026年12月25日（港区・文京区・川越市は12月22日、新宿区は2027年1月2日。各自治体の公式サイト）</p>
        <p className="mt-3 text-[var(--color-text-sub)] leading-relaxed">
          外壁塗装の補助金は、市区町村の住宅リフォーム助成や遮熱塗装の助成で受けられる場合があります。当サイトが公式サイトで確認した{listed.length}市区のうち、2026年12月25日までの確認で受付中で、12月29日時点でも受付期間内なのは{openWards.length}市区です（第4期の受付が2027年1月12日からの新宿区と、後期の期限を過ぎた川越市を除く）。外壁の塗装も対象なのは、大田区（10%・上限20万円）、杉並区（20%・上限15万円）、墨田区（屋根全体と合わせて10%・上限15万円）、葛飾区（5万円または10万円）です。川越市（5%・上限5万円）も外壁の塗装が対象ですが、後期の受付は2026年12月28日で期限を過ぎました。国のみらいエコ住宅2026事業（リフォーム）は外壁塗装を補助対象工事に含めておらず、2026年12月31日で受付を終了しました。
        </p>

        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-start gap-2">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
              <path d="M9 1L17 15H1L9 1Z" fill="var(--color-warning)" opacity="0.2" stroke="var(--color-warning)" strokeWidth="1.5"/>
              <path d="M9 7V10.5M9 13H9.01" stroke="var(--color-warning)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <p className="text-sm text-amber-800">
              助成金・補助金の内容は自治体・制度によって異なり、随時変更されます。最新情報はお住まいの自治体または国土交通省の公式サイトでご確認ください。
            </p>
          </div>
        </div>

        {/* 受付中（status は subsidies-wards.json） */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">受付中の自治体と補助額（2026年12月29日更新）</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-[var(--color-border)] bg-white">
              <thead>
                <tr className="bg-[var(--color-bg-alt)] text-left">
                  <th className="p-3 font-medium">自治体</th>
                  <th className="p-3 font-medium">塗装の対象</th>
                  <th className="p-3 font-medium">補助額</th>
                  <th className="p-3 font-medium">締切</th>
                </tr>
              </thead>
              <tbody>
                {openWards.map((w) => (
                  <tr key={w.slug} className="border-t border-[var(--color-border)] align-top">
                    <th className="p-3 text-left font-bold whitespace-nowrap">
                      <Link href={`/cost/subsidy/${w.slug}/`} className="text-[var(--color-primary)] hover:underline">{w.ward}</Link>
                    </th>
                    <td className="p-3 text-[var(--color-text-sub)]">{wardDesc[w.slug].part}</td>
                    <td className="p-3 text-[var(--color-text-sub)]">{wardDesc[w.slug].desc}</td>
                    <td className="p-3 text-[var(--color-text-sub)]">{wardDesc[w.slug].limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {betweenWards.map((w) => (
            <p key={w.slug} className="mt-3 text-sm text-[var(--color-text-sub)] leading-relaxed">
              <Link href={`/cost/subsidy/${w.slug}/`} className="text-[var(--color-primary)] hover:underline">{w.ward}</Link>
              （{wardDesc[w.slug].part}・{wardDesc[w.slug].desc}）は、{wardDesc[w.slug].limit}。
            </p>
          ))}
          <p className="mt-2 text-xs text-[var(--color-text-muted)] leading-relaxed">
            期間内でも、予算に達した時点で受付が終わる自治体があります。出典の公式ページは各自治体のページに掲載しています。個別ページのない中央区・目黒区・渋谷区などの制度は、東京23区の一覧に掲載しています。
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { href: "/cost/subsidy/tokyo-23ku/", title: "東京23区の外壁・屋根塗装の助成一覧", desc: "区ごとの対象・対象外と受付状況" },
              { href: "/cost/subsidy/seirei-shi/", title: "政令指定都市20市の外壁塗装の助成一覧", desc: "塗装を対象外と明記している市など" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="block p-4 bg-white border border-[var(--color-border)] rounded-xl hover:border-[var(--color-primary)] transition-colors">
                <span className="block font-bold text-sm text-[var(--color-text)]">{l.title}</span>
                <span className="block mt-1 text-xs text-[var(--color-text-sub)]">{l.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">補助の対象になる塗装の条件</h2>
          <div className="space-y-3">
            {paintTypes.map((t) => (
              <div key={t.title} className="p-4 bg-white border border-[var(--color-border)] rounded-xl">
                <h3 className="font-bold text-sm text-[var(--color-text)]">{t.title}</h3>
                <p className="mt-1 text-sm text-[var(--color-text-sub)] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-3">令和8年度の受付が終わった自治体</h2>
          <p className="mb-4 text-sm text-[var(--color-text-sub)] leading-relaxed">
            次の{closedWards.length}市区は、塗装などを対象にした令和8年度の受付を終えています。申込みの期間が短い自治体もあり、令和8年度は前橋市が5月11日〜6月10日、山形市の市補助タイプが4月20日〜24日と6月15日〜19日でした。来年度の実施は自治体ごとに異なり、千代田区は2027年3月下旬に公式ページで案内する予定、佐世保市は募集の予定がないとしています。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {closedWards.map((w) => (
              <Link key={w.slug} href={`/cost/subsidy/${w.slug}/`} className="block p-4 bg-white border border-[var(--color-border)] rounded-xl hover:border-[var(--color-primary)] transition-colors">
                <span className="block font-bold text-sm text-[var(--color-text)]">{w.ward}の補助金（受付終了）</span>
                <span className="block mt-1 text-xs text-[var(--color-text-sub)]">{wardDesc[w.slug].part}：{wardDesc[w.slug].desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* National subsidies */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">国の補助金は外壁塗装に使えるか</h2>
          <div className="space-y-4">
            {nationalSubsidies.map((s) => (
              <div key={s.name} className="bg-white border border-[var(--color-border)] rounded-xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-[var(--color-text)]">{s.name}</h3>
                  <span className="flex-shrink-0 px-2 py-0.5 bg-[var(--color-accent-light)] text-[var(--color-accent-dark)] text-xs rounded-md border border-[var(--color-accent)]">
                    {s.amount}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--color-text-sub)]">
                  <span className="font-medium text-[var(--color-text)]">条件：</span>{s.condition}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{s.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-muted)] leading-relaxed">
            子育てエコホーム支援事業は、2024年12月31日で交付申請（予約を含む）の受付を終了しています。住宅省エネ2025キャンペーンの各事業（先進的窓リノベ2025事業・給湯省エネ2025事業など）は、2026年3月で事業を終了しました。
          </p>
          <p className="mt-2 text-xs text-[var(--color-text-muted)] leading-relaxed">
            出典（2026年10月17日に公式サイトで確認、受付の終了・予算に対する申請額と2027年の事業は2027年1月1日に確認）：
            <a href="https://jutaku-shoene2026.mlit.go.jp/about/reform.html" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">住宅省エネ2026キャンペーン「リフォームについて」</a>
            ／
            <a href="https://mirai-eco2026.mlit.go.jp/reform/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">みらいエコ住宅2026事業「リフォーム」</a>
            ／
            <a href="https://mirai-eco2026.mlit.go.jp/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">みらいエコ住宅2026事業 公式サイト</a>
            ／
            <a href="https://window-renovation2026.env.go.jp/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">先進的窓リノベ2026事業 公式サイト</a>
            ／
            <a href="https://window-renovation2026.env.go.jp/news/2026120101.html" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">先進的窓リノベ2026事業「交付申請の受付終了について」</a>
            ／
            <a href="https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_mn4_000041.html" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">国土交通省「みらいエコ・ストック2027事業」</a>
            ／
            <a href="https://www.mlit.go.jp/jutakukentiku/house/content/002052604.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">国土交通省「みらいエコ・ストック2027事業の概要【住みつぐエコリフォーム】」（PDF）</a>
            ／
            <a href="https://www.env.go.jp/content/000455000.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">環境省「住宅省エネキャンペーンにおける3省連携」（令和9年度当初予算案・PDF）</a>
            ／
            <a href="https://kosodate-ecohome.mlit.go.jp/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">子育てエコホーム支援事業</a>
            ／
            <a href="https://jutaku-shoene2025.mlit.go.jp/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">住宅省エネ2025キャンペーン</a>
          </p>
        </section>

        {/* Application steps */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">補助金申請の手順</h2>
          <div className="space-y-4">
            {steps.map((step) => (
              <div key={step.step} className="flex items-start gap-4 p-4 bg-white border border-[var(--color-border)] rounded-xl">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[var(--color-accent)] text-white font-bold text-lg flex items-center justify-center">
                  {step.step}
                </span>
                <div>
                  <div className="font-bold text-[var(--color-text)] mb-1">{step.title}</div>
                  <div className="text-sm text-[var(--color-text-sub)]">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">助成金に関するよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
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

        <div className="mt-10 p-6 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white rounded-2xl text-center">
          <h3 className="font-bold text-xl mb-2">補助金の活用による外壁塗装の費用削減</h3>
          <p className="text-white/80 text-sm mb-4">補助金申請に対応する業者への無料見積もりには、一括見積もりサービスをご活用ください</p>
          <Link href="/ranking/" className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-white font-bold rounded-xl transition-colors">
            無料で業者を比較する
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
