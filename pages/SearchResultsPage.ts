import { expect, type Page } from "@playwright/test";

import { PaginationComponent } from "./components/PaginationComponent";
import { ProductsCatalogComponent } from "./components/ProductsCatalogComponent";
import { SiteHeaderComponent } from "./components/SiteHeaderComponent";
import { xPage } from "../framework/core/xPage";

export class SearchResultsPage extends xPage {
  readonly header = new SiteHeaderComponent(this.$("header"));
  readonly pagination = new PaginationComponent(this.$(".pagination"));
  readonly path: string;
  readonly results = new ProductsCatalogComponent(this.$(".features_items"));

  constructor(page: Page, readonly query: string) {
    super(page);
    this.path = `/products?search=${encodeURIComponent(this.query)}`;
  }

  async isOpened(): Promise<void> {
    await expect(this.results.title).toHaveText("Searched Products");
    await expect(this.page).toHaveURL(/\/products\?search=/);
  }

  async openProductDetails(name: string): Promise<void> {
    await this.results.openProductDetails(name);
  }
}
