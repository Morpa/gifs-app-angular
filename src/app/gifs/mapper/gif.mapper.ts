import type { Gif } from "../interfaces/gif.interface"
import type { GifItem } from "../interfaces/giphy.interfaces"

export class GifMapper {
  static mapGiphyToGif(item: GifItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    }
  }

  static mapGiphyItemsToGifArray(items: GifItem[]): Gif[] {
    return items.map(this.mapGiphyToGif)
  }
}
