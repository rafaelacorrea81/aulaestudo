window.DEFAULT_CONFIG = {
  "storeName": "Prime Imóveis",
  "storeSegment": "Imobiliária digital com imóveis residenciais e comerciais.",
  "logo": "assets/img/logo.svg",
  "banner": "",
  "primaryColor": "#0f172a",
  "secondaryColor": "#e2e8f0",
  "buttonColor": "#334155",
  "cartLabel": "Meus Interesses",
  "checkoutLabel": "Solicitar Visita",
  "orderLabel": "Solicitação",
  "enableDelivery": true,
  "enablePickup": true,
  "filterFields": [
    {
      "key": "tipo",
      "label": "Tipo de imóvel"
    },
    {
      "key": "bairro",
      "label": "Bairro"
    },
    {
      "key": "quartos",
      "label": "Quartos"
    },
    {
      "key": "valor",
      "label": "Faixa de preço",
      "type": "priceRange",
      "ranges": [
        {
          "label": "Até R$ 500 mil",
          "min": 0,
          "max": 500000
        },
        {
          "label": "R$ 500 mil a R$ 800 mil",
          "min": 500001,
          "max": 800000
        },
        {
          "label": "Acima de R$ 800 mil",
          "min": 800001,
          "max": 9999999
        }
      ]
    }
  ]
};
window.DEFAULT_PRODUCTS = [
  {
    "id": 1,
    "titulo": "Imóvel Prime 1",
    "tipo": "Apartamento",
    "finalidade": "Venda",
    "bairro": "Jardins",
    "cidade": "São Paulo",
    "valor": 395000,
    "quartos": 2,
    "banheiros": 3,
    "vagas": 1,
    "metragem": 63,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 2,
    "titulo": "Imóvel Prime 2",
    "tipo": "Apartamento",
    "finalidade": "Aluguel",
    "bairro": "Boa Vista",
    "cidade": "São Paulo",
    "valor": 440000,
    "quartos": 3,
    "banheiros": 1,
    "vagas": 2,
    "metragem": 71,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 3,
    "titulo": "Imóvel Prime 3",
    "tipo": "Casa",
    "finalidade": "Venda",
    "bairro": "Vila Nova",
    "cidade": "São Paulo",
    "valor": 485000,
    "quartos": 4,
    "banheiros": 2,
    "vagas": 0,
    "metragem": 79,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 4,
    "titulo": "Imóvel Prime 4",
    "tipo": "Apartamento",
    "finalidade": "Aluguel",
    "bairro": "Centro",
    "cidade": "São Paulo",
    "valor": 530000,
    "quartos": 1,
    "banheiros": 3,
    "vagas": 1,
    "metragem": 87,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 5,
    "titulo": "Imóvel Prime 5",
    "tipo": "Apartamento",
    "finalidade": "Venda",
    "bairro": "Jardins",
    "cidade": "São Paulo",
    "valor": 575000,
    "quartos": 2,
    "banheiros": 1,
    "vagas": 2,
    "metragem": 95,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 6,
    "titulo": "Imóvel Prime 6",
    "tipo": "Casa",
    "finalidade": "Aluguel",
    "bairro": "Boa Vista",
    "cidade": "São Paulo",
    "valor": 620000,
    "quartos": 3,
    "banheiros": 2,
    "vagas": 0,
    "metragem": 103,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 7,
    "titulo": "Imóvel Prime 7",
    "tipo": "Apartamento",
    "finalidade": "Venda",
    "bairro": "Vila Nova",
    "cidade": "São Paulo",
    "valor": 665000,
    "quartos": 4,
    "banheiros": 3,
    "vagas": 1,
    "metragem": 111,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 8,
    "titulo": "Imóvel Prime 8",
    "tipo": "Apartamento",
    "finalidade": "Aluguel",
    "bairro": "Centro",
    "cidade": "São Paulo",
    "valor": 710000,
    "quartos": 1,
    "banheiros": 1,
    "vagas": 2,
    "metragem": 119,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 9,
    "titulo": "Imóvel Prime 9",
    "tipo": "Casa",
    "finalidade": "Venda",
    "bairro": "Jardins",
    "cidade": "São Paulo",
    "valor": 755000,
    "quartos": 2,
    "banheiros": 2,
    "vagas": 0,
    "metragem": 127,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 10,
    "titulo": "Imóvel Prime 10",
    "tipo": "Apartamento",
    "finalidade": "Aluguel",
    "bairro": "Boa Vista",
    "cidade": "São Paulo",
    "valor": 800000,
    "quartos": 3,
    "banheiros": 3,
    "vagas": 1,
    "metragem": 135,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 11,
    "titulo": "Imóvel Prime 11",
    "tipo": "Apartamento",
    "finalidade": "Venda",
    "bairro": "Vila Nova",
    "cidade": "São Paulo",
    "valor": 845000,
    "quartos": 4,
    "banheiros": 1,
    "vagas": 2,
    "metragem": 143,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  },
  {
    "id": 12,
    "titulo": "Imóvel Prime 12",
    "tipo": "Casa",
    "finalidade": "Aluguel",
    "bairro": "Centro",
    "cidade": "São Paulo",
    "valor": 890000,
    "quartos": 1,
    "banheiros": 2,
    "vagas": 0,
    "metragem": 151,
    "imagem": "assets/img/imovel.svg",
    "descricaoCurta": "Localização estratégica com infraestrutura completa.",
    "descricaoCompleta": "Imóvel com documentação em dia, ambientes ventilados e fácil acesso ao transporte público."
  }
];
