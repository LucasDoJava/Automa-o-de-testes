# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: calcular-desconto.spec.ts >> UC001 - Calcular Desconto de Produto >> CT02 - Cliente B, Quantidade 0
- Location: tests\calcular-desconto.spec.ts:45:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('section')
Timeout: 5000ms
Expected pattern: /MSG002/i
Received string:  "·········
        Calculadora de Descontos
        Simule seus descontos para os seus produtos de acordo com o perfil de cliente e a quantidade de itens que serão comprados!·································
        ×
        Fator de desconto calculado com sucesso!·····
        Resultado do Cálculo do Desconto para o Produto······················
                Desconto alcançado:··············································································································
                            Tipo de Cliente:···········································································································································································
                            Quantidade orçada:···········································································································································································
                            Fator de desconto:···········································································································································································
                            Valor com desconto:················································································································
                                    R$·····················································································································································································
        Dados do Produto
        Verifique os dados originais do produto.····························································
                        Código do produto:·························································································································
                        Nome do produto:·························································································································
                        Valor do produto:·······················································································
                                    R$····················································································································································································
        Realizar Novo Cálculo
    "

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('section')
    8 × locator resolved to <section class="container">…</section>
      - unexpected value "
        
        Calculadora de Descontos
        Simule seus descontos para os seus produtos de acordo com o perfil de cliente e a quantidade de itens que serão comprados!
        
    
        
         
        ×
        Fator de desconto calculado com sucesso!
    
        Resultado do Cálculo do Desconto para o Produto
        
            
                Desconto alcançado:
            
            
                
                    
                    
                        
                            Tipo de Cliente:
                        
                        
                            
                        
                    
                    
                        
                            Quantidade orçada:
                        
                        
                            
                        
                    
                    
                        
                            Fator de desconto:
                        
                        
                            
                        
                    
                    
                        
                            Valor com desconto:
                        
                        
                            
                                
                                    R$
                                
                                
                            
                        
                    
                
            
        

        Dados do Produto
        Verifique os dados originais do produto.
        
            
                
                    
                        Código do produto:
                        
                            
                        
                    
                    
                        Nome do produto:
                        
                            
                        
                    
                    
                        Valor do produto:
                        
                            
                                
                                    R$
                                
                                
                            
                        
                    
                
            
        
        Realizar Novo Cálculo
    "

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - navigation [ref=e3]:
      - link "Calculadora de Descontos" [ref=e4] [cursor=pointer]:
        - /url: "#"
      - list [ref=e6]:
        - listitem [ref=e7]:
          - link "Página Inicial" [ref=e8] [cursor=pointer]:
            - /url: /
        - listitem [ref=e9]:
          - link "Calcular Desconto" [ref=e10] [cursor=pointer]:
            - /url: /produtos
        - listitem [ref=e11]:
          - link "Ajuda (FAQ)" [ref=e12] [cursor=pointer]:
            - /url: /ajuda
        - listitem [ref=e13]:
          - link "Contato" [ref=e14] [cursor=pointer]:
            - /url: /contato
  - generic [ref=e15]:
    - generic [ref=e16]:
      - heading "Calculadora de Descontos" [level=1] [ref=e17]
      - paragraph [ref=e18]: Simule seus descontos para os seus produtos de acordo com o perfil de cliente e a quantidade de itens que serão comprados!
    - generic [ref=e19]:
      - button [ref=e20] [cursor=pointer]: ×
      - text: Fator de desconto calculado com sucesso!
    - heading "Resultado do Cálculo do Desconto para o Produto" [level=1] [ref=e21]
    - generic [ref=e22]:
      - heading "Desconto alcançado:" [level=5] [ref=e24]
      - generic [ref=e26]:
        - generic [ref=e27]:
          - generic [ref=e28]: "Tipo de Cliente:"
          - textbox "Tipo de Cliente:" [ref=e30]: B
        - generic [ref=e31]:
          - generic [ref=e32]: "Quantidade orçada:"
          - textbox "Quantidade orçada:" [ref=e34]: "0"
        - generic [ref=e35]:
          - generic [ref=e36]: "Fator de desconto:"
          - textbox "Fator de desconto:" [ref=e38]: 0,85 (ou seja, 15% de desconto)
        - generic [ref=e39]:
          - generic [ref=e40]: "Valor com desconto:"
          - generic [ref=e42]:
            - generic [ref=e44]: R$
            - textbox "Valor com desconto:" [ref=e45]: 455,81
    - heading "Dados do Produto" [level=2] [ref=e46]
    - heading "Verifique os dados originais do produto." [level=4] [ref=e47]
    - generic [ref=e50]:
      - generic [ref=e51]:
        - generic [ref=e52]: "Código do produto:"
        - textbox "Código do produto:" [ref=e54]: "1"
      - generic [ref=e55]:
        - generic [ref=e56]: "Nome do produto:"
        - textbox "Nome do produto:" [ref=e58]: Awesome Marble Clock
      - generic [ref=e59]:
        - generic [ref=e60]: "Valor do produto:"
        - generic [ref=e62]:
          - generic [ref=e64]: R$
          - textbox "Valor do produto:" [ref=e65]: 536,25
    - link "Realizar Novo Cálculo" [ref=e66] [cursor=pointer]:
      - /url: /produtos
  - contentinfo [ref=e67]:
    - generic [ref=e68]: © 2020 Calculadora de Descontos
```

# Test source

```ts
  1  | import { expect, Page } from '@playwright/test';
  2  | 
  3  | export class DiscountResultPage {
  4  |   constructor(private readonly page: Page) {}
  5  | 
  6  |   async validarMensagemDeSucesso() {
  7  |     await expect(this.page.locator('section'))
  8  |       .toContainText(/calculado com sucesso/i);
  9  |   }
  10 | 
  11 |   async validarMensagemDeErro(mensagem: RegExp) {
> 12 |     await expect(this.page.locator('section')).toContainText(mensagem);
     |                                                ^ Error: expect(locator).toContainText(expected) failed
  13 |   }
  14 | 
  15 |   async validarFatorDeDesconto(fator: string) {
  16 |     await expect(this.page.getByRole('textbox', { name: 'Fator de desconto:' })).toHaveValue(new RegExp(fator));
  17 |   }
  18 | 
  19 |   async validarTipoDeCliente(tipo: 'A' | 'B' | 'C') {
  20 |     await expect(this.page.getByRole('textbox', { name: 'Tipo de Cliente:' })).toHaveValue(tipo);
  21 |   }
  22 | 
  23 |   async validarQuantidade(quantidade: number) {
  24 |     await expect(this.page.getByRole('textbox', { name: 'Quantidade orçada:' })).toHaveValue(String(quantidade));
  25 |   }
  26 | }
```