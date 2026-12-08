import backgroundMovie from '../../../official-shop/src/assets/img/movie/動画素材4.mp4'

const bannerModules = import.meta.glob(
  '../../../official-shop/src/assets/img/banners/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
)

const banners = Object.values(bannerModules)
const findBanner = (filename) => banners.find((image) => image.includes(filename)) ?? banners[0]

export const slides = [
  {
    image: findBanner('ccf64_niginigi_banner'),
    subtitle: 'ComicCity福岡64 グッズ',
    title: 'にじにじ ガチャガチャ 8種',
  },
  {
    image: findBanner('3Dkye_banner'),
    subtitle: 'ComicCity福岡64 グッズ',
    title: '3Dキーホルダー 3種',
  },
  {
    image: findBanner('Gachapon1'),
    subtitle: 'ComicCity福岡64 グッズ',
    title: 'Comic City福岡 特設ブース',
  },
  {
    image: findBanner('ccf64_niginigi_banner'),
    subtitle: 'ピックアップ',
    title: 'スペシャルコンテンツ 04',
  },
  {
    image: findBanner('3Dkye_banner'),
    subtitle: 'ニュース',
    title: 'インフォメーション 05',
  },
  {
    image: findBanner('Gachapon1'),
    subtitle: 'クリエイター',
    title: '参加メンバー紹介 06',
  },
  {
    image: findBanner('Gachapon2'),
    subtitle: 'グッズ',
    title: 'オリジナルグッズ 07',
  },
  {
    image: findBanner('Gachapon1'),
    subtitle: 'グッズ',
    title: 'オリジナルグッズ 08',
  },
  {
    image: findBanner('ccf64_niginigi_banner'),
    subtitle: '特集',
    title: '限定コラボ企画 08',
  },
  {
    image: findBanner('Gachapon1'),
    subtitle: 'イベント',
    title: 'リアルイベント案内 09',
  },
  {
    image: findBanner('ccf64_niginigi_banner'),
    subtitle: 'デジタル',
    title: 'ミニゲーム配信 10',
  },
  {
    image: 'https://placehold.jp/1200x500/ecc94b/ffffff/png?text=ASOVIVA+Slide+11',
    subtitle: 'インフォ',
    title: 'お知らせまとめ 11',
  },
]

export { backgroundMovie }
