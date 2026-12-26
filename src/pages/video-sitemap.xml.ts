// /video-sitemap.xml: tells Google which page each clinic video lives on, so the video can show
// in Google's video results for that page. Listed in robots.txt; submit it in Search Console too.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { VIDEOS, STORY_VIDEO_META, durationSeconds } from '../data/videos';
import { STORIES } from '../data/stories';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const entries = [
    ...VIDEOS.map((v) => ({ page: `/videos/${v.slug}`, id: v.id, title: v.title, description: v.summary, uploaded: v.uploaded, duration: v.duration })),
    ...STORIES.filter((s) => s.video && STORY_VIDEO_META[s.video]).map((s) => ({
      page: `/patient-stories/${s.slug}`,
      id: s.video!,
      title: s.headline,
      description: `${s.name}, ${s.age}, from ${s.city}: ${s.outcome}`,
      uploaded: STORY_VIDEO_META[s.video!].uploaded,
      duration: STORY_VIDEO_META[s.video!].duration,
    })),
  ];
  const urls = entries
    .map(
      (e) => `  <url>
    <loc>${SITE.url}${e.page}</loc>
    <video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/${e.id}/hqdefault.jpg</video:thumbnail_loc>
      <video:title>${esc(e.title)}</video:title>
      <video:description>${esc(e.description)}</video:description>
      <video:player_loc>https://www.youtube.com/embed/${e.id}</video:player_loc>
      <video:duration>${durationSeconds(e.duration)}</video:duration>
      <video:publication_date>${e.uploaded}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
