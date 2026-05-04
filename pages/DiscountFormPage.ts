import { Page } from '@playwright/test';

export class DiscountFormPage {
  constructor(private readonly page: Page) {}

  async selecionarTipoDeCliente(tipo: 'A' | 'B' | 'C') {
    await this.page.getByRole('combobox').selectOption(tipo);
  }

  async informarQuantidade(quantidade: number) {
    await this.page.getByRole('textbox', { name: 'Quantidade:' }).fill(String(quantidade));
  }

  async calcularDesconto() {
    await this.page.getByRole('button', { name: 'Calcular Desconto!' }).click();
  }

  async preencherFormulario(tipo: 'A' | 'B' | 'C', quantidade: number) {
    await this.selecionarTipoDeCliente(tipo);
    await this.informarQuantidade(quantidade);
  }
}