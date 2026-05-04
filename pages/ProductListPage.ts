import { Page } from '@playwright/test';

export class ProductListPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('https://calculadora.diegoquirino.net/');
    await this.page.getByRole('link', { name: 'Calcular Desconto' }).first().click();
  }

  async selecionarPrimeiroProdutoParaCalculo() {
  await this.page.locator('a:has-text("$")').first().click();
}
}