import { HttpClient } from "@angular/common/http"
import { computed, effect, Injectable, inject, signal } from "@angular/core"
import { map, type Observable, tap } from "rxjs"
import { environment } from "@/environments/environment"
import type { Gif } from "../interfaces/gif.interface"
import type { GiphyResponse } from "../interfaces/giphy.interfaces"
import { GifMapper } from "../mapper/gif.mapper"

const GIFS_KEY = "gifs"

const loadFromLocalStorage = () => {
  const gifsFromLocalStorage = localStorage.getItem(GIFS_KEY) ?? "{}"
  const gifs = JSON.parse(gifsFromLocalStorage)

  return gifs
}

@Injectable({ providedIn: "root" })
export class GifsService {
  private http = inject(HttpClient)

  trendingGifs = signal<Gif[]>([])
  trendGifsLoading = signal(false)

  private trendingPage = signal(0)

  trendingGifGroup = computed<Gif[][]>(() => {
    const groups = []

    for (let i = 0; i < this.trendingGifs().length; i += 3) {
      groups.push(this.trendingGifs().slice(i, i + 3))
    }

    return groups
  })

  searchHistory = signal<Record<string, Gif[]>>(loadFromLocalStorage())
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()))

  constructor() {
    this.loadingTradingGifs()
  }

  saveGifsToLocalStorage = effect(() => {
    const historyString = JSON.stringify(this.searchHistory())
    localStorage.setItem(GIFS_KEY, historyString)
  })

  loadingTradingGifs() {
    if (this.trendGifsLoading()) return

    this.trendGifsLoading.set(true)

    this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.apiKey,
          limit: 20,
          offset: this.trendingPage() * 2,
        },
      })
      .subscribe((resp) => {
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data)
        this.trendingGifs.update((currentGifs) => [...currentGifs, ...gifs])
        this.trendingPage.update((page) => page + 1)
        this.trendGifsLoading.set(false)
      })
  }

  searchGifs(query: string): Observable<Gif[]> {
    return this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
        params: {
          api_key: environment.apiKey,
          limit: 20,
          q: query,
        },
      })
      .pipe(
        map(({ data }) => data),
        map((item) => GifMapper.mapGiphyItemsToGifArray(item)),
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLocaleLowerCase()]: items,
          }))
        }),
      )
  }

  getHistoryGifs(query: string): Gif[] {
    return this.searchHistory()[query] ?? []
  }
}
