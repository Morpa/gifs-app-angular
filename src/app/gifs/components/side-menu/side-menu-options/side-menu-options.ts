import { Component } from "@angular/core"
import { RouterLink, RouterLinkActive } from "@angular/router"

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
  menuOption: MenuOption[] = [
    {
      icon: "fa-solid fa-chart-line",
      label: "Populares",
      subLabel: "Gifs populares",
      route: "/dashboard/trending",
    },
    {
      icon: "fa-solid fa-magnifying-glass",
      label: "Buscar",
      subLabel: "Buscar gifs",
      route: "/dashboard/search",
    },
  ]
}
