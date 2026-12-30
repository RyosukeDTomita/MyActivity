export interface LTPresentation {
  date: string;
  title: string;
  eventUrl: string;
  slideUrl: string;
  youtubeUrl?: string;
  // 発表時間(例: "5分")。日付の横に表示する
  duration?: string;
  // Activitiesタブで折りたたみ時に最新(先頭)と並べて表示する代表作。未指定なら先頭だけを表示する
  featured?: boolean;
}

export interface PodcastAppearance {
  date?: string;
  title: string;
  links: {
    podcast?: string;
    amazonMusic?: string;
    spotify?: string;
    youtube?: string;
  };
}

export interface TechBlogPost {
  date: string;
  title: string;
  platform: 'Qiita' | 'Zenn' | 'Other';
  url: string;
  tags?: string[];
  description?: string;
}

export interface AtCoderMilestone {
  date: string;
  title: string;
  // コンテスト成績証(https://atcoder.jp/users/<user>/history/share/<contest>)
  contestName?: string;
  contestUrl?: string;
}

export interface Session {
  date: string;
  time?: string;
  // 発表時間(例: "45分")。日付・時刻の横に表示する
  duration?: string;
  title: string;
  eventName?: string;
  eventUrl: string;
  // セッション一覧(タイムテーブル)のURL
  sessionListUrl?: string;
  slideUrl: string;
  // 登壇時の写真。public/images/配下のパス
  image?: string;
}

export interface InternalStudySession {
  date: string;
  time?: string;
  title: string;
  platform: 'Qiita' | 'Zenn' | 'Other';
  url: string;
}

export const podcastAppearances: PodcastAppearance[] = [
  {
    date: "2025/08/21",
    title: "#126 成長を加速させるのは\"傲慢さ\"かもしれない/富田涼介④",
    links: {
      podcast: "https://podcasts.apple.com/jp/podcast/126-%E6%88%90%E9%95%B7%E3%82%92%E5%8A%A0%E9%80%9F%E3%81%95%E3%81%9B%E3%82%8B%E3%81%AE%E3%81%AF-%E5%82%B2%E6%85%A2%E3%81%95-%E3%81%8B%E3%82%82%E3%81%97%E3%82%8C%E3%81%AA%E3%81%84-nri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B/id1653563200?i=1000722819458",
      spotify: "https://open.spotify.com/episode/68In2HuOKF6TNqyxDOm9uN",
      amazonMusic: "https://music.amazon.co.jp/podcasts/3e2c415b-5a48-4a1b-8810-5c0be5488e9a/episodes/50c06a9a-447e-40ac-8514-7dde40bfb416/%E8%81%B4%E3%81%8F%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2type-126-%E6%88%90%E9%95%B7%E3%82%92%E5%8A%A0%E9%80%9F%E3%81%95%E3%81%9B%E3%82%8B%E3%81%AE%E3%81%AF%E3%80%81%E2%80%9C%E5%82%B2%E6%85%A2%E3%81%95%E2%80%9D%E3%81%8B%E3%82%82%E3%81%97%E3%82%8C%E3%81%AA%E3%81%84%EF%BC%8Fnri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B%E2%91%A3",
      youtube: "https://www.youtube.com/watch?v=s3GtfLJQVB4"
    }
  },
  {
    date: "2025/08/07",
    title: "#125 会社名を背負って記事を書く、責任の大きさが成長を後押ししてくれた/富田涼介③",
    links: {
      spotify: "https://open.spotify.com/episode/6Z9yXsDiqrtiktIYioFq9m",
      podcast: "https://podcasts.apple.com/us/podcast/125-%E4%BC%9A%E7%A4%BE%E5%90%8D%E3%82%92%E8%83%8C%E8%B2%A0%E3%81%A3%E3%81%A6%E8%A8%98%E4%BA%8B%E3%82%92%E6%9B%B8%E3%81%8F-%E8%B2%AC%E4%BB%BB%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%95%E3%81%8C%E6%88%90%E9%95%B7%E3%82%92%E5%BE%8C%E6%8A%BC%E3%81%97%E3%81%97%E3%81%A6%E3%81%8F%E3%82%8C%E3%81%9F-nri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA/id1653563200?i=1000720912856",
      amazonMusic: "https://music.amazon.co.jp/podcasts/3e2c415b-5a48-4a1b-8810-5c0be5488e9a/episodes/d02103f7-04e3-4307-9c1a-e5ea27070370/%E8%81%B4%E3%81%8F%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2type-125-%E4%BC%9A%E7%A4%BE%E5%90%8D%E3%82%92%E8%83%8C%E8%B2%A0%E3%81%A3%E3%81%A6%E8%A8%98%E4%BA%8B%E3%82%92%E6%9B%B8%E3%81%8F%E3%80%81%E8%B2%AC%E4%BB%BB%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%95%E3%81%8C%E6%88%90%E9%95%B7%E3%82%92%E5%BE%8C%E6%8A%BC%E3%81%97%E3%81%97%E3%81%A6%E3%81%8F%E3%82%8C%E3%81%9F%EF%BC%8Fnri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B%E2%91%A2",
      youtube: "https://www.youtube.com/watch?v=YwljcLsklgY"
    }
  },
  {
    date: "2025/07/31",
    title: "#124 考えうる最悪な想定を超えなければ、前向きになれる/富田涼介②",
    links: {
      podcast: "https://podcasts.apple.com/jp/podcast/124-%E8%80%83%E3%81%88%E3%81%86%E3%82%8B%E6%9C%80%E6%82%AA%E3%81%AA%E6%83%B3%E5%AE%9A%E3%82%92%E8%B6%8A%E3%81%88%E3%81%AA%E3%81%91%E3%82%8C%E3%81%B0-%E5%89%8D%E5%90%91%E3%81%8D%E3%81%AB%E3%81%AA%E3%82%8C%E3%82%8B-nri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B/id1653563200?i=1000719803026",
      amazonMusic: "https://music.amazon.co.jp/podcasts/3e2c415b-5a48-4a1b-8810-5c0be5488e9a/episodes/2e749c6f-56bb-4342-b0e9-c3f8acdf223a/%E8%81%B4%E3%81%8F%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2type-124-%E8%80%83%E3%81%88%E3%81%86%E3%82%8B%E6%9C%80%E6%82%AA%E3%81%AA%E6%83%B3%E5%AE%9A%E3%82%92%E8%B6%8A%E3%81%88%E3%81%AA%E3%81%91%E3%82%8C%E3%81%B0%E3%80%81%E5%89%8D%E5%90%91%E3%81%8D%E3%81%AB%E3%81%AA%E3%82%8C%E3%82%8B%EF%BC%8Fnri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B%E2%91%A1",
      spotify: "https://open.spotify.com/episode/4nV7TgdJdsXrL78JH1WSxu",
      youtube: "https://www.youtube.com/watch?v=kffGRaxi-A8"
    }
  },
  {
    date: "2025/07/24",
    title: "#123 成長のきっかけは、アウトプットに強制感をもたせたこと/富田涼介①",
    links: {
      podcast: "https://podcasts.apple.com/jp/podcast/123-%E6%88%90%E9%95%B7%E3%81%AE%E3%81%8D%E3%81%A3%E3%81%8B%E3%81%91%E3%81%AF-%E3%82%A2%E3%82%A6%E3%83%88%E3%83%97%E3%83%83%E3%83%88%E3%81%AB%E5%BC%B7%E5%88%B6%E6%84%9F%E3%82%92%E6%8C%81%E3%81%9F%E3%81%9B%E3%81%9F%E3%81%93%E3%81%A8-nri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B/id1653563200?i=1000718692119",
      amazonMusic: "https://music.amazon.co.jp/podcasts/3e2c415b-5a48-4a1b-8810-5c0be5488e9a/episodes/616ce0ab-a966-4580-8e98-1dcbf024372d/%E8%81%B4%E3%81%8F%E3%82%A8%E3%83%B3%E3%82%B8%E3%83%8B%E3%82%A2type-123-%E6%88%90%E9%95%B7%E3%81%AE%E3%81%8D%E3%81%A3%E3%81%8B%E3%81%91%E3%81%AF%E3%80%81%E3%82%A2%E3%82%A6%E3%83%88%E3%83%97%E3%83%83%E3%83%88%E3%81%AB%E5%BC%B7%E5%88%B6%E6%84%9F%E3%82%92%E6%8C%81%E3%81%9F%E3%81%9B%E3%81%9F%E3%81%93%E3%81%A8%EF%BC%8Fnri%E3%82%BB%E3%82%AD%E3%83%A5%E3%82%A2%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC%E3%82%BA-%E5%AF%8C%E7%94%B0%E6%B6%BC%E4%BB%8B%E2%91%A0",
      spotify: "https://open.spotify.com/episode/1bEnIamRjXVpCFMOebS0CK",
      youtube: "https://www.youtube.com/watch?v=4zHdDy07j2c"
    }
  }
];

// 新しいものが上に来るよう降順で管理する
export const sessions: Session[] = [
  {
    date: "2026/11/28",
    time: "14:15-15:00",
    title: "インナーソースをAIに使ってもらい、高品質なアウトプットを量産したい!\n～Springベースの内製フレームワークチームでの取り組み紹介～",
    eventName: "JJUG CCC 2026 Fall",
    eventUrl: "https://ccc.java-users.jp/",
    sessionListUrl: "https://sessionize.com/api/v2/o3lp3zi7/view/GridSmart",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/jjug-2026-fall-nri-sponsor",
    duration: "45分"
  },
  {
    date: "2026/08/28",
    title: "なぜ、Haskellは美しいと言われるのか?",
    eventName: "Netadashi Meetup #17",
    eventUrl: "https://peatix.com/event/5095532",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/naze-haskell-ha-utsukushii-to-iwareru-no-ka",
    image: "./images/why-haskell-is-beautiful.webp",
    duration: "25分"
  }
];

export const ltPresentations: LTPresentation[] = [
  {
    date: "2026/12/15",
    title: "Haskellから学んだ検証しやすいコードの書き方",
    eventUrl: "https://yokohama-agile.connpass.com/event/413785/",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/2026-12-15-yokohamaagile",
    duration: "5分"
  },
  {
    date: "2025/07/30",
    title: "TDDで開発がどう良くなったか",
    eventUrl: "https://increments.connpass.com/event/359655/",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/number-qiitabash-tddde-zi-fen-no-kai-fa-gadoubian-watutaka",
    youtubeUrl: "https://www.youtube.com/watch?v=PX61gLhpAO8",
    duration: "10分"
  },
  {
    date: "2025/07/02",
    title: "MCPのセキュリティ",
    eventUrl: "https://increments.connpass.com/event/356654/",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/number-qiitabash-mcpnosekiyuritei",
    youtubeUrl: "https://www.youtube.com/watch?v=ahgWRiOqOrU",
    duration: "10分"
  },
  {
    date: "2025/05/28",
    title: "TDDでAIに設計イメージを伝える",
    eventUrl: "https://increments.connpass.com/event/351227/",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/number-qiitabash-tdddeainishe-ji-imeziwochuan-eru",
    youtubeUrl: "https://www.youtube.com/watch?v=lP9SbkZCDSI",
    duration: "10分",
    featured: true
  },
  {
    date: "2025/04/14",
    title: "ネット上のたくさんの誰かのおかげでエンジニアになれた話と\nQiitaを書くようになって得た知見の共有",
    eventUrl: "https://increments.connpass.com/event/347388/",
    slideUrl: "https://speakerdeck.com/ryosukedtomita/14",
    youtubeUrl: "https://www.youtube.com/watch?v=lNkD_DECvtQ",
    duration: "10分"
  }
];

export const techBlogPosts: TechBlogPost[] = [];

// 新しいものが上に来るよう降順で管理する
export const atCoderMilestones: AtCoderMilestone[] = [
  {
    date: "2026/06/27",
    title: "入茶",
    contestName: "ABC464",
    contestUrl: "https://atcoder.jp/users/HathawayNoa/history/share/abc464"
  },
  {
    date: "2025/10/05",
    title: "初参加",
    contestName: "ABC344",
    contestUrl: "https://atcoder.jp/users/HathawayNoa/history/share/abc344"
  }
];

export const internalStudySessions: InternalStudySession[] = [
  {
    date: "2026/08/05",
    time: "12:00-13:00",
    title: "Haskellでクラウドネイティブに挑戦する~musl静的バイナリをk3sで動かしてみた〜",
    platform: "Qiita",
    url: "https://qiita.com/sigma_devsecops/items/a8ef33ddc89ec319fc0f"
  },
  {
    date: "2026/05/14",
    time: "17:00-18:00",
    title: "関数型プログラミングを知らない人向けに、「Haskellって何が面白いの?」と聞かれた時の回答",
    platform: "Qiita",
    url: "https://qiita.com/sigma_devsecops/items/3f2a397e944401fcc6cb"
  }
];

// Helper function to convert YouTube URL to embed URL
export function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export interface AdventCalendar {
  year: number;
  title: string;
  url: string;
  articleCount: number;
  // followerRanking: 一人アドベントカレンダーのフォロワー数1位、completion: 25記事完走
  achievement?: {
    type: "followerRanking" | "completion";
    url: string;
  };
}

// 新しい年が上
export const adventCalendars: AdventCalendar[] = [
  {
    year: 2026,
    title: "リスタート Haskell",
    url: "https://qiita.com/advent-calendar/2026/re-start-haskll",
    articleCount: 4,
    achievement: {
      type: "followerRanking",
      url: "https://qiita.com/advent-calendar/2026/ranking/subscriptions/categories/solo_advent_calendar"
    }
  },
  {
    year: 2025,
    title: "HaskellでAtCoderに参加してみた",
    url: "https://qiita.com/advent-calendar/2025/haskell-atcoder",
    articleCount: 11,
    achievement: {
      type: "followerRanking",
      url: "https://qiita.com/advent-calendar/2025/ranking/subscriptions/categories/solo_advent_calendar"
    }
  },
  {
    year: 2024,
    title: "セキュリティごった煮一人完走チャレンジ",
    url: "https://qiita.com/advent-calendar/2024/sigma_security",
    articleCount: 25,
    achievement: {
      type: "completion",
      url: "https://blog.qiita.com/adventcalendar-2024-qiitapresents-winners/"
    }
  }
];
