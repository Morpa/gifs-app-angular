import { HttpClient } from "@angular/common/http"
import { Injectable, inject, signal } from "@angular/core"
import { map } from "rxjs"
import { environment } from "@/environments/environment"
import type { Gif } from "../interfaces/gif.interface"
import type { GiphyResponse } from "../interfaces/giphy.interfaces"
import { GifMapper } from "../mapper/gif.mapper"

@Injectable({ providedIn: "root" })
export class GifsService {
  private http = inject(HttpClient)

  trendingGifs = signal<Gif[]>([])
  trendGifsLoading = signal(true)

  constructor() {
    this.loadingTradingGifs()
  }

  loadingTradingGifs() {
    this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.apiKey,
          limit: 20,
        },
      })
      .subscribe((resp) => {
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data)
        this.trendingGifs.set(gifs)
        this.trendGifsLoading.set(false)
      })
  }

  searchGifs(query: string) {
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
      )
  }
}
