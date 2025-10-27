import type { Page } from "@playwright/test";
import { test as base } from "@playwright/test";

import { InitiateProjectPage } from "./initiateProjectPage";
import { HomePage } from "./homePage";
import { ProductPage } from "./productPage";
import { HandToolsPage } from "./handToolsPage";
import { SettingsPage } from "./settingsPage";
import { FormPage } from "./formPage";

/**
 * PageManager centralizes access to all page objects for tests.
 * Use onXPage() methods to get page instances.
 */

export class PageManager {
  private readonly homePage: HomePage;
  private readonly categoriesMenu: CategoriesMenu;
  private readonly productPage: ProductPage;
  private readonly handToolsPage: HandToolsPage;
  // private readonly formPage: FormPage;

  constructor(page: Page, baseUrl?: string) {
    this.homePage = new HomePage(page);
    this.categoriesMenu = new CategoriesMenu(page);
    this.productPage = new ProductPage(page);
    this.handToolsPage = new HandToolsPage(page);
    // this.formPage = new FormPage(page, baseUrl!);
  }

  onHomePage() {
    return this.homePage;
  }

  onCategoriesMenu() {
    return this.categoriesMenu;
  }

  onProductPage() {
    return this.productPage;
  }

  onHandToolsPage() {
    return this.handToolsPage;
  }

  // onFormPage() {
  //   return this.formPage;
  // }
}
