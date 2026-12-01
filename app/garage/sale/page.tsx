import type { Metadata } from "next";

import PageTheme from "@/components/PageTheme";
import Breadcrumb from "@/components/Breadcrumb";
import { getSiteTree } from "@/lib/get-site-pages";
import HeroFull from "@/components/HeroFull";
import PhotoTileGrid from "@/components/PhotoTileGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "分譲ガレージハウス",
  description: "",
};

export const sitemapTitle = "分譲ガレージハウス";

export default function Sale() {
  const pages = getSiteTree();

  return (
    <PageTheme theme="garage" headerMode="transparent">
      <Breadcrumb pages={pages} />

      <HeroFull
        src="/images/sale-0-p.webp"
        mobileSrc="/images/sale-0-s.webp"
        alt="分譲ガレージハウス"
        titleLines={["手ごろな価格で実現する", "夢にまで見たガレージライフ。"]}
        priority
      />

      <section className="page-section">
        <div className="site-container">
          <div className="content-body">
          <h2>分譲ガレージハウスとは？</h2>
          <p>ガレージハウスと言えば、注文建築で建てるか、賃貸で借りるか、そのどちらかであることが多いです。<br />理由は割と簡単で、こだわりが強すぎるので、買うのであれば特注になるということ。その決断に至らない間はとりあえず借りて暮らしてみようということになることが多いからだと思います。</p><p></p>
          <h3>分譲ガレージハウスはないのか？</h3>
          <p>じゃあ建売りのガレージハウスはないのかと言うと、そんなことはないのです。あるにはあります。ですが、やっぱり稀少です。<br />新築分譲の建売りで作る家は、どうしても価格勝負になります。ガレージハウスは特別な構造になるので、コスパ良く仕上げるのは難しいです。ですから新築分譲でガレージハウスとして売られている物件に関しては、ガレージハウスとは銘打っていたとしても、内実は車庫付き戸建てのジャンルの域を完全には出ていないと考えたほうが良いかもしれません。</p>
          <h3>「ビルトインガレージ戸建て」という視点で探す</h3>
          <p>リビングからガラス越しにガレージが見えるようなガチのガレージライフは難しいとしても、外から車で帰った後は雨に濡れることなく家に入る。そのくらいは実現したいと考える人が買うのが分譲ガレージハウスです。そういう視点で見てみれば、案外物件はあります。</p>
          <h3>雪国の地方の戸建てという選択肢</h3>
          <p>雪国にお住まいであれば、地方の戸建てを狙うのは一つの選択肢としてアリだと思います。<br />雪国では冬場の積雪から車を守るため、インナーガレージが一般的です。積雪の多いエリアでは豪雪で玄関が埋まらないよう2階に玄関を置き、1階をシャッターガレージにしている家が多くあります。しかも複数台駐車可の仕様としているため、台数が少なければ車のメンテナンスやDIYスペースも充分確保できます。リビングとのガラス張りの接続ということはまずありませんが、概ねガレージ部分は機能的です。趣味のスペースとしてではなく生活の必要性から作られたガレージスペースではありますが、DIY好きの人のアトリエ的な使い方にも向いています。そういった探し方も検討してみてはいかがでしょうか。</p>
          <h3>中古ガレージハウスという選択</h3>
          <p>しかし、やはりどうしてもガチなガレージハウスを買いたいということであれば、個人的には中古から探すことをお勧めします。中古であれば予算を抑えつつも、こだわりの詰まった物件が多数あります。注文建築であれば元がしっかり作られていますから、築年数が多少古くても問題ない物件もあります。それをさらに自分好みにアレンジするのも手です。特にご自身のこだわりが尖ったものであれば、似たようなコンセプトの物件があっても逆に万人受けせず売れ残っていることも考えられます。そのような尖った希望を実現するにはお金が掛かりますが、中古であれば需要が少なければ価格はこなれます。そこを狙うというのが賢い方法です。</p>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-container">
          <SectionHeading title="こちらのガレージも参考に" />
          <PhotoTileGrid items={[
        {
          href: "/garage/used",
          src: "/images/used-0-b.webp",
          alt: "中古ガレージハウス",
          title: "中古ガレージハウス",
          text: "予算を抑えて、こだわりを勝ち取る。",
        },
        {
          href: "/garage/build",
          src: "/images/build-0-b.webp",
          alt: "ガレージハウス注文建築",
          title: "ガレージハウス注文建築",
          text: "こだわり、余すところなく形にする。",
        },
        {
          href: "/garage/rent",
          src: "/images/rent-0-b.webp",
          alt: "賃貸ガレージハウス",
          title: "賃貸ガレージハウス",
          text: "買うか。借りるか。どうするか。",
        }
      ]} tone="overlay" />
        </div>
      </section>
    </PageTheme>
  );
}
