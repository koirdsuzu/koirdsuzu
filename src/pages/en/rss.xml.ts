import rss from '@astrojs/rss';
import { entries } from '../../lib/content';
import { names, u } from '../../config/site';
import { getT } from '../../i18n';
export async function GET(context: { site: URL }) {
  const t = getT('en'), nm = names('en'), items: any[] = [];
  for (const section of ['news', 'blog']) for (const i of await entries(section, 'en')) if (!i.entry.data.draft) items.push({ title: i.entry.data.title, pubDate: i.entry.data.date, description: i.entry.data.summary, link: u('/en/' + section + '/' + i.entry.id + '/') });
  items.sort((a, b) => +b.pubDate - +a.pubDate);
  return rss({ title: nm.name, description: t.tagline + ' - ' + t.sections.news.desc + ' / ' + t.sections.blog.desc, site: context.site, items, customData: '<language>en</language>' });
}
