import type { xLocator } from "../../framework/core/xLocator";
import { xComponent } from "../../framework/core/xComponent";

export class PaginationComponent extends xComponent {
  readonly activePage = this.$("li.active");
  readonly nextButton = this.$("li.next a, a[rel='next']");
  readonly pages = this.$("li");
  readonly previousButton = this.$("li.prev a, a[rel='prev']");

  pageLink(pageNumber: number): xLocator {
    return this.root.getByRole("link", { name: String(pageNumber), exact: true }) as xLocator;
  }

  async goToPage(pageNumber: number): Promise<void> {
    await this.pageLink(pageNumber).click();
  }

  async goToNext(): Promise<void> {
    await this.nextButton.click();
  }

  async goToPrevious(): Promise<void> {
    await this.previousButton.click();
  }
}
