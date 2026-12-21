'use client';
import {useI18n} from '../i18n';
import HighlightLastWord from '../HighlightLastWord';
import { LiveCategoryTiles } from '../LiveCatalogue';



export default function CollectionsPage() {
 const {t}=useI18n();
  return (
    <main className="listing-page" id="main">
      <div className="shell">
        <div className="section-heading">
          <h1><HighlightLastWord text={t("shopByCategory")}/></h1>
          <a className="button button-outline" href="/shop/">{t("viewAllProducts")}</a>
        </div>
        <LiveCategoryTiles />
      </div>
    </main>
  );
}
