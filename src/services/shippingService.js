import { FREE_SHIPPING_THRESHOLD } from '../data/products';

export async function fetchAddressByCep(rawCep) {
  const cleanCep = (rawCep || '').replace(/\D/g, '');
  if (cleanCep.length !== 8) {
    throw new Error('CEP deve conter 8 dígitos.');
  }

  const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
  if (!response.ok) {
    throw new Error('Erro ao consultar serviço de CEP.');
  }

  const data = await response.json();
  if (data.erro) {
    throw new Error('CEP não encontrado.');
  }

  return {
    cep: cleanCep,
    formattedCep: cleanCep.replace(/(\d{5})(\d{3})/, '$1-$2'),
    street: data.logradouro || '',
    neighborhood: data.bairro || '',
    city: data.localidade || '',
    state: data.uf || '',
  };
}

export function calculateShippingOptions(state, subtotal) {
  const isSouthOrSoutheast = ['SP', 'RJ', 'MG', 'ES', 'PR', 'SC', 'RS'].includes((state || '').toUpperCase());
  const qualifiesForFreeShipping = isSouthOrSoutheast && subtotal >= FREE_SHIPPING_THRESHOLD;

  const standardPrice = qualifiesForFreeShipping ? 0 : (isSouthOrSoutheast ? 14.90 : 26.50);
  const expressPrice = isSouthOrSoutheast ? 22.90 : 38.90;

  return [
    {
      id: 'standard',
      name: qualifiesForFreeShipping ? 'Frete Grátis (Econômico)' : 'Envio Padrão (Correios PAC)',
      price: standardPrice,
      days: isSouthOrSoutheast ? '3 a 6 dias úteis' : '7 a 12 dias úteis',
      isFree: standardPrice === 0,
      description: 'Embalagem botânica reforçada com plástico bolha ecológico e cheirinho especial'
    },
    {
      id: 'express',
      name: 'Envio Expresso (SEDEX)',
      price: expressPrice,
      days: isSouthOrSoutheast ? '1 a 3 dias úteis' : '3 a 5 dias úteis',
      isFree: false,
      description: 'Prioridade máxima na esteira de cura e envio imediato'
    },
    {
      id: 'pickup',
      name: 'Retirar no Ateliê Grão de Luz',
      price: 0,
      days: 'Pronto em até 24h',
      isFree: true,
      description: 'Retirada com horário agendado em nosso ateliê com café e boas-vindas'
    }
  ];
}

