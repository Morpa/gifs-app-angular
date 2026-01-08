import {
  type AfterViewInit,
  Component,
  type ElementRef,
  inject,
  viewChild,
} from "@angular/core"
import { ScrollStateService } from "../../../shared/services/scroll-state.service"
import { GifsService } from "../../services/gifs.service"

@Component({
  selector: "app-trending-page",
  // imports: [GifList],
  templateUrl: "./trending-page.html",
})
export default class TrendingPage implements AfterViewInit {
  gifService = inject(GifsService)
  scrollStateService = inject(ScrollStateService)

  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>("groupDiv")

  ngAfterViewInit(): void {
    const scrollDiv = this.scrollDivRef()?.nativeElement
    if (!scrollDiv) return

    scrollDiv.scrollTop = this.scrollStateService.trendingScrollState()
  }

  onScroll() {
    const scrollDiv = this.scrollDivRef()?.nativeElement
    if (!scrollDiv) return

    const scrollTop = scrollDiv.scrollTop
    const clientHeight = scrollDiv.clientHeight
    const scrollHeight = scrollDiv.scrollHeight
    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight
    this.scrollStateService.trendingScrollState.set(scrollTop)

    if (isAtBottom) {
      this.gifService.loadingTradingGifs()
    }
  }
}
