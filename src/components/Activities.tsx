'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import { Calendar, ExternalLink, Presentation, Podcast, Music, Play, BookOpen, Hash, Trophy, ChevronDown } from 'lucide-react';
import { adventCalendars, ltPresentations, podcastAppearances, sessions, techBlogPosts, internalStudySessions, atCoderMilestones, getYouTubeEmbedUrl } from '@/data/activitiesData';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/translations/translations';
import { GithubIcon } from '@/components/BrandIcons';

// 自分のリポジトリを除いた、マージ済みPRの一覧
const ossContributionsUrl = 'https://github.com/pulls?q=is:pr+is:merged+author:RyosukeDTomita+-user:RyosukeDTomita';

interface CollapsibleSectionProps {
  title: string;
  items: ReactNode[];
  // 折りたたみ時に最新(先頭)と並べて表示するitemsの位置
  featuredIndex?: number;
  showMoreLabel: string;
  showLessLabel: string;
}

// 最新(先頭)とfeaturedIndexの項目だけを表示し、残りはボタンで展開する。
// 見出しだけの折りたたみだと中身があることに気づきにくいため、少なくとも1件は常に見せる
function CollapsibleSection({ title, items, featuredIndex = 0, showMoreLabel, showLessLabel }: CollapsibleSectionProps) {
  const [expanded, setExpanded] = useState(false);
  // 先頭とfeaturedIndexが同じなら1件だけになる。並びは元の順序(新しい順)を保つ
  const visibleIndices = featuredIndex === 0 ? [0] : [0, featuredIndex];
  const hiddenCount = items.length - visibleIndices.length;

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
        {title}
      </h2>
      <div className="space-y-6">
        {expanded ? items : visibleIndices.map((index) => items[index])}
      </div>
      {hiddenCount > 0 && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
          >
            <span className="font-medium">
              {expanded ? showLessLabel : `${showMoreLabel}(+${hiddenCount})`}
            </span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Activities() {
  const { language } = useLanguage();
  const t = translations[language].profile.activities;

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* OSS Contributions Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          {t.ossContributions}
        </h2>

        <div className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700">
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {t.ossContributionsDescription}
          </p>
          <a
            href={ossContributionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Merged Pull Request</span>
          </a>
        </div>
      </div>

      {/* Podcast Appearances Section */}
      <CollapsibleSection
        title="聴くエンジニアtype"
        showMoreLabel={t.showMore}
        showLessLabel={t.showLess}
        items={podcastAppearances.map((podcast, index) => (
          <div
            key={index}
            style={{ animationDelay: `${0.1 * index}s` }}
            className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {podcast.title}
            </h3>
            
            {podcast.date && (
              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">{podcast.date}</span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-4">
              {podcast.links.podcast && (
                <a
                  href={podcast.links.podcast}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Podcast className="w-4 h-4" />
                  <span>Apple Podcast</span>
                </a>
              )}
              
              {podcast.links.amazonMusic && (
                <a
                  href={podcast.links.amazonMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Music className="w-4 h-4" />
                  <span>Amazon Music</span>
                </a>
              )}
              
              {podcast.links.spotify && (
                <a
                  href={podcast.links.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Music className="w-4 h-4" />
                  <span>Spotify</span>
                </a>
              )}
              
              {podcast.links.youtube && (
                <a
                  href={podcast.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Play className="w-4 h-4" />
                  <span>YouTube</span>
                </a>
              )}
            </div>
          </div>
        ))}
      />

      {/* Sessions Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          {t.sessions}
        </h2>

        <div className="space-y-6">
          {sessions.map((session, index) => (
            <div
              key={index}
              style={{ animationDelay: `${0.1 * index}s` }}
              className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 whitespace-pre-line">
                {session.title}
              </h3>

              {session.eventName && (
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  {session.eventName}
                </p>
              )}

              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">{session.date}</span>
                {session.time && (
                  <span className="text-xs ml-2">{session.time}</span>
                )}
                {session.duration && (
                  <span className="text-xs ml-2">{session.duration}</span>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={session.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{t.eventPage}</span>
                </a>

                {session.sessionListUrl && (
                  <a
                    href={session.sessionListUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{t.sessionList}</span>
                  </a>
                )}

                <a
                  href={session.slideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Presentation className="w-4 h-4" />
                  {/* Speaker Deckの資料は他セクションと表記を揃える */}
                  <span>{session.slideUrl.startsWith('https://speakerdeck.com/') ? t.slides : t.material}</span>
                </a>
              </div>

              {session.image && (
                <div className="mt-4 w-full md:w-1/2">
                  <Image
                    src={session.image}
                    alt={session.title}
                    width={680}
                    height={510}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* LT Presentations Section */}
      <CollapsibleSection
        title={t.ltPresentations}
        featuredIndex={Math.max(0, ltPresentations.findIndex((lt) => lt.featured))}
        showMoreLabel={t.showMore}
        showLessLabel={t.showLess}
        items={ltPresentations.map((lt, index) => {
          const embedUrl = lt.youtubeUrl ? getYouTubeEmbedUrl(lt.youtubeUrl) : null;
        
          return (
            <div
              key={index}
              style={{ animationDelay: `${0.1 * index}s` }}
              className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 whitespace-pre-line">
                {lt.title}
              </h3>
            
              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">{lt.date}</span>
                {lt.duration && (
                  <span className="text-xs ml-2">{lt.duration}</span>
                )}
              </div>
            
              <div className="flex flex-wrap gap-4 mb-4">
                <a
                  href={lt.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{t.eventPage}</span>
                </a>
              
                <a
                  href={lt.slideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Presentation className="w-4 h-4" />
                  <span>{t.slides}</span>
                </a>
              </div>
            
              {embedUrl && (
                <div className="mt-4">
                  <div className="w-full md:w-1/2">
                    <div className="rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-900">
                      <iframe
                        src={embedUrl}
                        title={lt.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full"
                        style={{ aspectRatio: '16/9', height: '300px' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      />

      {/* Internal Study Sessions Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          {t.internalStudySessions}
        </h2>

        <div className="space-y-6">
          {internalStudySessions.map((session, index) => (
            <div
              key={index}
              style={{ animationDelay: `${0.1 * index}s` }}
              className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {session.title}
              </h3>

              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">{session.date}</span>
                {session.time && (
                  <span className="text-xs ml-2">{session.time}</span>
                )}
              </div>

              <a
                href={session.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
              >
                <BookOpen className="w-4 h-4" />
                <span>Material({session.platform})</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Blog Section */}
      <div className="mb-12 mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          {t.techBlog}
        </h2>

        {/* Qiita Advent Calendar */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center">
            Qiita Advent Calendar
          </h3>
          <ul className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-md divide-y divide-gray-200 dark:divide-slate-700">
            {adventCalendars.map((calendar) => (
              <li
                key={calendar.url}
                className="group relative flex items-baseline gap-4 sm:gap-6 px-4 sm:px-6 py-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <span className="shrink-0 text-sm tabular-nums text-gray-500 dark:text-gray-400">
                  {calendar.year}
                </span>
                <div className="min-w-0 flex-1">
                  {/* after:で行全体をクリック範囲にする */}
                  <a
                    href={calendar.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors after:absolute after:inset-0"
                  >
                    {calendar.title}
                  </a>
                  {calendar.achievement && (
                    <a
                      href={calendar.achievement.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 mt-1 flex w-fit items-center gap-1.5 text-sm text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <Trophy className="w-4 h-4 shrink-0" />
                      <span>{t.adventCalendarAchievements[calendar.achievement.type]}</span>
                    </a>
                  )}
                </div>
                <span className="shrink-0 text-sm tabular-nums text-gray-500 dark:text-gray-400">
                  {calendar.articleCount}{t.articleCountSuffix}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Qiita Tech Spring */}
        <div className="mb-8 text-center">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
            Qiita Tech Spring 2025
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            2025/06/17〜2025/07/15
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://qiita.com/tech-festa/2025/ranking/user"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-4 py-2 rounded-full hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
            >
              <span className="font-medium">ユーザいいねランキング 30位 132いいね</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://qiita.com/tech-festa/2025/ranking/user?sort=articles_count"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              <span className="font-medium">ユーザ投稿数ランキング 10位 20記事</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://qiita.com/tech-festa/2025/award"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-4 py-2 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"
            >
              <span className="font-medium">Advanced Organizations 達成</span>
              <span className="text-sm">(合計100いいね以上かつ合計20記事以上投稿)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        
        <div className="space-y-6">
          {techBlogPosts.map((post, index) => (
            <div
              key={index}
              style={{ animationDelay: `${0.1 * index}s` }}
              className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {post.title}
                  </h3>
                  
                  <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">{post.date}</span>
                    <span className="mx-2">·</span>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {post.platform}
                    </span>
                  </div>
                  
                  {post.description && (
                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                      {post.description}
                    </p>
                  )}
                  
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex items-center gap-2 mb-4">
                      <Hash className="w-4 h-4 text-gray-500" />
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{t.viewArticle}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Haskell AtCoder Section */}
      <div className="mb-12 mt-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Haskell AtCoder
        </h2>

        <div className="space-y-6">
          {atCoderMilestones.map((milestone, index) => (
            <div
              key={index}
              style={{ animationDelay: `${0.1 * index}s` }}
              className="animate-fade-in-left bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-slate-700"
            >
              <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white mb-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                {milestone.title}
              </h3>

              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="text-sm">{milestone.date}</span>
              </div>

              {milestone.contestUrl && (
                <a
                  href={milestone.contestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span className="text-sm">{milestone.contestName}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
