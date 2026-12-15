import { useMemo, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';

type SocialChannel = 'all' | 'youtube' | 'facebook' | 'linkedin';

interface SocialChannelCard {
  id: Exclude<SocialChannel, 'all'>;
  name: string;
  handle: string;
  description: string;
  followersLabel: string;
  href: string;
  accentGradient: string;
}

interface SocialFeedPost {
  id: string;
  channel: Exclude<SocialChannel, 'all'>;
  channelLabel: string;
  handle: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  durationOrMetric: string;
  href: string;
}

const CHANNELS: SocialChannelCard[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@elimunest',
    description: 'Bursar tutorials, school setup guides, and principal interviews.',
    followersLabel: 'YouTube Channel · Video Guides',
    href: 'https://www.youtube.com/@elimunest',
    accentGradient: 'from-[#0047B3] to-[#007D82]',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'ElimuNest',
    description: 'Daily term-opening updates, school highlights, and parent portal tips.',
    followersLabel: 'Facebook Page · School Community',
    href: 'https://www.facebook.com/elimunest',
    accentGradient: 'from-[#006699] to-[#00874B]',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'ElimuNest',
    description: 'Leadership briefings for school directors, boards, and bursars.',
    followersLabel: 'LinkedIn · Education Operations',
    href: 'https://www.linkedin.com/company/elimunest',
    accentGradient: 'from-[#06234B] to-[#00874B]',
  },
];

const LIVE_FEED_POSTS: SocialFeedPost[] = [
  {
    id: 'yt-1',
    channel: 'youtube',
    channelLabel: 'YouTube',
    handle: '@elimunest',
    publishedAt: '2 hours ago',
    title: 'Walkthrough: Bursar Term Fee & M-Pesa Ledger on Laptop',
    excerpt:
      'Step-by-step guide showing how school bursars reconcile Paybill transactions against student admission numbers in minutes.',
    imageUrl: '/src/assets/images/kenyan_bursar_laptop_office_1795006700808.jpg',
    imageAlt: 'Kenyan school bursar reviewing term fee collections on his laptop',
    durationOrMetric: '04:18 Video',
    href: 'https://www.youtube.com/@elimunest',
  },
  {
    id: 'fb-1',
    channel: 'facebook',
    channelLabel: 'Facebook',
    handle: 'ElimuNest',
    publishedAt: '5 hours ago',
    title: 'Teachers Entering Term Exam Scores Straight from Mobile',
    excerpt:
      'Subject teachers across 25+ partner schools now key in CBC and KCSE marks directly from their phones with instant moderation.',
    imageUrl: '/src/assets/images/kenyan_teacher_phone_exams_1795006699285.jpg',
    imageAlt: 'Kenyan male teacher entering exam marks on his smartphone in class',
    durationOrMetric: '148 Reactions · 22 Shares',
    href: 'https://www.facebook.com/elimunest',
  },
  {
    id: 'li-1',
    channel: 'linkedin',
    channelLabel: 'LinkedIn',
    handle: 'ElimuNest',
    publishedAt: 'Yesterday',
    title: 'How Principals Track Attendance & Academic Progress Live',
    excerpt:
      'School leaders review real-time class attendance, fee recovery, and exam performance from a single executive laptop dashboard.',
    imageUrl: '/src/assets/images/kenyan_principal_laptop_office_1795006700349.jpg',
    imageAlt: 'Kenyan school principal reviewing school analytics on his laptop',
    durationOrMetric: '310 Impressions · 18 Comments',
    href: 'https://www.linkedin.com/company/elimunest',
  },
];

function ChannelIcon({ channel }: { channel: Exclude<SocialChannel, 'all'> }) {
  if (channel === 'youtube') {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  if (channel === 'facebook') {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SocialFeedsSection() {
  const [selectedChannel, setSelectedChannel] = useState<SocialChannel>('all');
  const [activeVideoPost, setActiveVideoPost] = useState<SocialFeedPost | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleFeeds = useMemo(() => {
    if (selectedChannel === 'all') return LIVE_FEED_POSTS;
    return LIVE_FEED_POSTS.filter((post) => post.channel === selectedChannel);
  }, [selectedChannel]);

  return (
    <section
      id="community-feeds"
      className="border-b border-[#DCE6F0] bg-gradient-to-b from-white via-[#F4F8FA] to-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0047B3]">
              Social Channels &amp; Live Feeds
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#06234B] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Follow ElimuNest across YouTube, Facebook, and LinkedIn.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore walkthrough tutorials, school roll-call milestones, and live updates from
              our partner schools across every channel.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter live social feeds by platform"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EDF4FA] p-1 shrink-0"
          >
            {(
              [
                { id: 'all', label: 'All Feeds' },
                { id: 'youtube', label: 'YouTube' },
                { id: 'facebook', label: 'Facebook' },
                { id: 'linkedin', label: 'LinkedIn' },
              ] as { id: SocialChannel; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedChannel(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedChannel === tab.id
                    ? 'bg-gradient-to-r from-[#0047B3] to-[#00874B] text-white'
                    : 'text-[#1E3A5F] hover:text-[#06234B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Spread of Social Media Icon Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CHANNELS.map((channel) => {
            const isSelected = selectedChannel === channel.id;
            return (
              <div
                key={channel.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-colors ${
                  isSelected ? 'border-[#00874B] ring-1 ring-[#00874B]' : 'border-[#DCE6F0]'
                }`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${channel.accentGradient}`} />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${channel.accentGradient} text-white`}
                      >
                        <ChannelIcon channel={channel.id} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#06234B]">
                          {channel.name}
                        </h3>
                        <p className="font-mono text-xs font-medium text-[#00874B]">
                          {channel.handle}
                        </p>
                      </div>
                    </div>

                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ElimuNest on ${channel.name}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0047B3] hover:text-[#00874B] whitespace-nowrap"
                    >
                      <span>Open</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {channel.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DCE6F0] pt-4">
                    <span className="text-xs text-slate-500">{channel.followersLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedChannel((prev) => (prev === channel.id ? 'all' : channel.id))
                      }
                      className="text-xs font-semibold text-[#0047B3] hover:text-[#00874B] cursor-pointer whitespace-nowrap"
                    >
                      {isSelected ? 'Show All Feeds' : `Filter ${channel.name} Feed`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Feeds Directly Below the Social Channel Cards */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#06234B]">
              Live Channel Feeds
            </h3>
            <span className="text-xs text-slate-500">
              Showing {visibleFeeds.length}{' '}
              {visibleFeeds.length === 1 ? 'recent update' : 'recent updates'}
            </span>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleFeeds.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-3'
            }`}
          >
            {visibleFeeds.map((post) => {
              const imgFailed = Boolean(failedImages[post.id]);
              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE6F0] bg-white"
                >
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden bg-[#EDF4FA]">
                      {!imgFailed ? (
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#06234B] to-[#00874B] text-white">
                          <ChannelIcon channel={post.channel} />
                        </div>
                      )}

                      {post.channel === 'youtube' && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoPost(post)}
                          aria-label={`Preview video: ${post.title}`}
                          className="absolute inset-0 flex items-center justify-center bg-[#06234B]/30 hover:bg-[#06234B]/45 transition-colors cursor-pointer"
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00874B] text-white shadow-md">
                            <Play className="ml-0.5 h-5 w-5" />
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <span className="font-semibold text-[#0047B3]">{post.channelLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#00874B]">{post.handle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <h4 className="mt-2 font-display text-base font-bold text-[#06234B]">
                        {post.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#DCE6F0] px-6 py-3.5 text-xs">
                    <span className="font-mono text-slate-500 tabular-nums">
                      {post.durationOrMetric}
                    </span>
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#00874B] hover:text-[#0047B3]"
                    >
                      <span>View on {post.channelLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Inline Video Briefing Preview Modal when clicking YouTube Play */}
      {activeVideoPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06234B]/70 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl overflow-hidden rounded-xl border border-[#DCE6F0] bg-white shadow-xl">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0047B3] to-[#00874B]" />
            <div className="flex items-center justify-between border-b border-[#DCE6F0] px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0047B3]">
                  YouTube · {activeVideoPost.handle}
                </p>
                <h3 id="video-preview-title" className="font-display text-base font-bold text-[#06234B]">
                  {activeVideoPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoPost(null)}
                aria-label="Close video preview"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-hidden rounded-lg border border-[#DCE6F0]">
                <img
                  src={activeVideoPost.imageUrl}
                  alt={activeVideoPost.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeVideoPost.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#DCE6F0] pt-4">
                <span className="font-mono text-xs text-slate-500">
                  {activeVideoPost.durationOrMetric}
                </span>
                <a
                  href={activeVideoPost.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-[#0047B3] to-[#00874B] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  <span>Watch Full Video on YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
