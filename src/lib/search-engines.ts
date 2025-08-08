import { SearchEngine } from '@/types'

export const searchEngines: SearchEngine[] = [
  {
    name: 'Google',
    url: 'https://www.google.com/search?q=',
    icon: '🔍'
  },
  {
    name: 'Bing',
    url: 'https://www.bing.com/search?q=',
    icon: '🔎'
  },
  {
    name: 'DuckDuckGo',
    url: 'https://duckduckgo.com/?q=',
    icon: '🦆'
  },
  {
    name: '百度',
    url: 'https://www.baidu.com/s?wd=',
    icon: '🐻'
  }
]

export const defaultSearchEngine = searchEngines[0]

export function getSearchUrl(engine: string, query: string): string {
  const searchEngine = searchEngines.find(e => e.name === engine) || defaultSearchEngine
  return searchEngine.url + encodeURIComponent(query)
}
