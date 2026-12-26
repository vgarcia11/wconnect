# Loja Wconnect

Loja de serviços da Wconnect. O visitante escolhe produtos e soluções sob medida, sem preços, e pede a proposta no WhatsApp. É um site estático, sem etapa de compilação.

| Arquivo | O que tem |
|---|---|
| `catalogo.js` | Produtos, soluções, cases, prêmios e ilustrações. É o arquivo a editar quando um texto mudar |
| `loja.js` | Funcionamento da loja, número de retorno e pedido de cases |
| `loja.css` | Visual |
| `vercel.json` | Cabeçalhos de segurança |

## Ver no computador

```
python3 -m http.server 8000
```

## Retorno ao canal

O link enviado pelo bot pode trazer `?canal=whatsapp`. Sem o parâmetro, ou com um canal que não está em `RETORNOS` (em `loja.js`), o pedido vai para o WhatsApp (11) 5028-6511. Para outro canal, acrescente uma entrada nessa lista.

## Link direto para um produto

`#wai`, `#apolo`, `#credify`, `#wtrust` e `#solucoes` abrem a loja no ponto certo. Exemplo: `/?canal=whatsapp#apolo`.

## Dados que vêm da conversa

O bot envia o link com um código temporário, como `/?c=<código>#apolo`. A loja troca o código por nome, e-mail e CNPJ já conhecidos e preenche a tela "Para quem é a proposta?". O código vale 24 horas e sai do endereço assim que a página abre. Sem código, os campos ficam em branco.

Com o código, o pedido também não depende de mensagem: a loja entrega o texto ao fluxo `WCONNECT_LOJA_pedido`, no n8n wconnect.tech, e a Luzia continua a conversa de onde parou, no mesmo canal. Se um atendente assumiu a conversa, ele recebe o pedido em nota privada. Se a entrega não for possível, a loja oferece a mensagem pronta, como para o visitante direto. O código serve para um pedido.

## Cases em PDF

A loja envia e-mail, CNPJ e o código do case ao fluxo `WCONNECT_LOJA_cases`, no n8n wconnect.tech. O fluxo confere os dados, registra o pedido na tabela `loja_wconnect_pedidos_case` e manda por e-mail um link do PDF que vale 3 dias. A loja nunca recebe o link.

Para incluir um case, acrescente o código em `catalogo.js` e, com o mesmo código, no nó "Validar dados" do fluxo.

## Fonte

Montserrat, a mesma do site da Wconnect, sob a licença em `fontes/LICENSE-Montserrat.txt`.
