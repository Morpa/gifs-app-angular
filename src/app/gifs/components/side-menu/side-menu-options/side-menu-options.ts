import { Component, inject } from "@angular/core"
import { RouterLink, RouterLinkActive } from "@angular/router"
import { GifsService } from "../../../services/gifs.service"

interface MenuOption {
  label: string
  subLabel: string
  route: string
  icon: string
}

@Component({
  selector: "side-menu-options",
  imports: [RouterLink, RouterLinkActive],
  templateUrl: "./side-menu-options.html",
})
export class SideMenuOptions {
  gifService = inject(GifsService)

  menuOption: MenuOption[] = [
    {
      icon: "fa-solid fa-chart-line",
      label: "Viral",
      subLabel: "Os GIFs do momento",
      route: "/dashboard/trending",
    },
    {
      icon: "fa-solid fa-magnifying-glass",
      label: "Garimpar",
      subLabel: "Ache aquele GIF especial",
      route: "/dashboard/search",
    },
  ]
}
