import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <nav
          className="site-footer__nav"
          aria-label="フッターメニュー"
        >
          <Link
            href="/company/"
            className="site-footer__link"
          >
            会社概要
          </Link>

          <Link
            href="/company/terms/"
            className="site-footer__link"
          >
            利用規約
          </Link>

          <Link
            href="/company/contact/"
            className="site-footer__link"
          >
            お問い合わせ
          </Link>
        </nav>

        <p className="site-footer__copyright">
          © 空相人
        </p>
      </div>
    </footer>
  );
}