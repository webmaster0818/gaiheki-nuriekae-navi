// ASP 発行の計測リンク（href・img・パラメータは発行のまま。<a> の中身と rel だけ変更・もしもの href に https: を付与）
// 計測URLは開かないこと。PR 表記はリンクの近くに置く。
export const affiliateLinks: Record<string, string> = {
  // A8 外壁塗装の窓口（s00000022710001）2026-12-14 設置
  "gaiheki-madoguchi":
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+FT796Y+4V8C+60H7M" rel="nofollow sponsored noopener">外壁塗装の窓口の公式サイトで無料見積もり</a> <img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIQI9+FT796Y+4V8C+60H7M" alt="">',
  // もしも リショップナビ外壁塗装（p_id=1819）2026-12-14 設置
  "reshop-navi":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984675&p_id=1819&pc_id=3498&pl_id=25467" rel="nofollow sponsored noopener" referrerpolicy="no-referrer-when-downgrade" attributionsrc>リショップナビ外壁塗装の公式サイトで無料見積もり</a><img src="//i.moshimo.com/af/i/impression?a_id=5984675&p_id=1819&pc_id=3498&pl_id=25467" width="1" height="1" style="border:none;" loading="lazy">',
  // felmat ヌリカエ（1981）2026-12-23 設置
  nurikae:
    '<a href="https://t.felmat.net/fmcl?ak=Q1981Q.1.K39958H.E138229B" target="_blank" rel="nofollow sponsored noopener">ヌリカエの公式サイトで無料見積もり</a><img src="https://t.felmat.net/fmimp/Q1981Q.K39958H.E138229B" width="1" height="1" alt="" style="border:none;" />',
};
