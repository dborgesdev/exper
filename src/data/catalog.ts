import type { Configuration } from '../lib/links'

type Model = { name: Configuration; price: number; type: string; description: string; features: string[] }

export const models: Model[] = [
  { name: 'Radio', price: 1379.76, type: 'ESSENCIAL', description: 'Comunicação via rádio HT para quem busca uma configuração dedicada à fonia.', features: ['Conexão com rádio HT comum'] },
  { name: 'Hybrid', price: 1879.79, type: 'HÍBRIDO', description: 'Rádio HT e Bluetooth integrado à concha. Faça ligações, ouça músicas e utilize o áudio do capacete em gravações de vídeo.', features: ['Rádio HT', 'Bluetooth integrado', 'Dois canais de áudio independentes'] },
  { name: 'Connect', price: 2199.77, type: 'INTERCOMUNICAÇÃO', description: 'Todos os recursos do Hybrid, com intercomunicação direta entre dois capacetes, em full-duplex e com alcance de até 800 metros.', features: ['Rádio HT + Bluetooth', 'Intercomunicação sem celular', 'Conversação simultânea'] },
]

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatPrice = brl.format

type Feature = [label: string, radio: boolean | string, hybrid: boolean | string, connect: boolean | string]
export const comparison: Feature[] = [
  ['Comunicação via rádio HT', true, true, true],
  ['Intercomunicação entre capacetes', false, false, true],
  ['Conectividade Bluetooth®', false, true, true],
  ['Conchas com certificação acústica (75 a 2.000 Hz)', true, true, true],
  ['Ligações, músicas e áudio para vídeos', false, true, true],
  ['Rádio e Bluetooth simultâneos', false, true, true],
  ['Full-duplex (fala simultânea entre capacetes)', false, false, true],
  ['Alcance da intercomunicação', '—', '—', 'Até 800 m'],
  ['Autonomia da bateria', '—', '4 h', '4 h'],
  ['Tempo aproximado de recarga', '—', '2 h', '2 h'],
  ['Compatível com rádios HT comuns', true, true, true],
  ['Padrão de construção e acabamento Exper', true, true, true],
]

export const colors = [
  { name: 'Amarelo', image: 'amarelo', swatch: '#f4ba18' },
  { name: 'Neon', image: 'neon', swatch: '#d5ea1b' },
  { name: 'Branco', image: 'branco', swatch: '#fff' },
  { name: 'Laranja', image: 'laranja', swatch: '#f27021' },
  { name: 'Preto fosco', image: 'preto-fosco', swatch: '#3b3b3b' },
  { name: 'Preto brilhante', image: 'preto-brilhante', swatch: '#111' },
  { name: 'Grafite fosco', image: 'grafite-fosco', swatch: '#4b4c50' },
  { name: 'Grafite brilhante', image: 'grafite-brilhante', swatch: '#373b41' },
  { name: 'Vermelho fosco', image: 'vermelho-fosco', swatch: '#a32129' },
  { name: 'Vermelho brilhante', image: 'vermelho-brilhante', swatch: '#db2028' },
  { name: 'Azul metálico', image: 'azul-metalico', swatch: '#184878' },
  { name: 'Verde', image: 'verde', swatch: '#179e08' },
] as const
