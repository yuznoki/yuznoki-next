import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "月極ガレージ賃貸経営",
  description: "",
};

export const sitemapTitle = "月極ガレージ賃貸経営";

export default function MonthlyRentout() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/monthly-rentout-0-p.webp"
        mobileSrc="/images/monthly-rentout-0-s.webp"
        alt="月極ガレージ賃貸経営"
        titleLines={["青空駐車場より", "投資効率を上げるコツ"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>月極ガレージ賃貸経営</h2>
          <p>青空駐車場をガレージにして貸す。当然コストが掛かりますが、その分賃料も上がります。いくらコストを掛けて、いくらの収益アップとなるのか。その算段がとても大事です。</p>
          <h3>ガレージ化するかどうかの基準</h3>
          <p>例えば青空駐車場として15,000円が相場のエリアで、ガレージにすると賃料が30,000円になるとすれば、賃料の差額は15,000円です。<br />でもガレージ化することで、停められる台数は減ります。ガレージの壁や柱の厚み、人の乗り降りのスペースを確保する必要があるためです。青空駐車場であれば隣のスペースも出入りに使えますが、壁があるとはみ出して出入りすることができないからです。<br />では実際に、10台の青空駐車場をガレージ化して賃料が2倍になるケースで計算してみましょう。</p>
          <ul className="content-list">
            <li>15,000円×10台＝15万円</li>
            <li>30,000円×7台＝21万円</li>
          </ul>
          <p>賃料が2倍になったからといって、売り上げが2倍になるわけではないんですよね。ここをきちんと計算しておかないと失敗します。<br />ガレージの建築コストは、ローコスト型でも1台あたり100万円以上掛かります。仮に150万円として上の例で計算すると、掛かるコストは</p>
          <ul className="content-list">
            <li>コスト：150万円×7台分＝1,050万円</li>
            <li>売り上げ増：（21万円－15万円）×12ヵ月＝72万円</li>
            <li>コスト回収までに要する期間：約14.6年。投資利回り約6.9％</li>
          </ul>
          <p>という計算が成り立ちます。建物の固定資産税や修繕費、火災保険料等、ガレージ化することによる経費の上積み分もありますから、慎重に計算する必要があります。</p>
          <h3>事前リサーチ</h3>
          <p>まず、月極ガレージにしようと考えているエリアについての市場相場のリサーチが必要です。<br />青空駐車場で貸した場合に、賃料相場がいくらくらいなのか。月極ガレージとした場合はいくらになるのか。この数字をリサーチすることで、上の計算ができるようになります。<br />続いて、需要の調査です。<br />青空駐車場を借りる層と、ガレージを借りる層とでは、求めているものが違います。青空駐車場では、自宅に車を置くスペースがないというニーズが中心です。ガレージでは、しっかり格納したいという目的で選ばれます。同じ「車を停めるスペース」でも、利用者の意識が異なるのです。このことを意識することで、その想定エリアで勝負を掛けられるスキマ（勝機）が見つかる可能性があります。</p>
          <h3>月極ガレージかそれ以外か</h3>
          <p>これらのリサーチを踏まえて、他の選択肢も含めて結論を出すと後悔が少なくなると思います。<br />掛ける経費に見合わないようなら青空駐車場でいく。あえて経費をもう少し掛けてガレージハウスにする。車需要の低いエリアであればガレージではなく賃貸住宅や貸しビルを検討する。ご自身の資金・銀行融資等の与信状況も踏まえてベストな選択をしてください。あるいは利回り等より、「どうしてもやってみたい！」を形にするというのももちろんアリだと思います。いずれにしても後悔のないようなリサーチをしていただきたいと思います。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="やっぱりこっち？" />
          <PhotoTileGrid items={[
        {
          href: "/garage/monthly",
          src: "/images/monthly-0-b.webp",
          alt: "月極ガレージ",
          title: "月極ガレージ",
          text: "月極ガレージを借りたい人へ。",
        },
        {
          href: "/garage/rentout",
          src: "/images/rentout-0-b.webp",
          alt: "ガレージハウス賃貸経営",
          title: "ガレージハウス賃貸経営",
          text: "ガレージハウスの賃貸経営なら。",
        },
        {
          href: "/garage/parking-rentout",
          src: "/images/parking-rentout-0-b.webp",
          alt: "貸駐車場賃貸経営",
          title: "貸駐車場賃貸経営",
          text: "そのまま青空駐車場として貸す。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
