import { IngredienteReceita } from "./types";

export function formatarTempo(tempo: string): string {
  // Divide a string de tempo em horas, minutos e segundos
  const [horas, minutos, segundos] = tempo.split(":").map(Number);

  // Caso os minutos e segundos sejam zero, retorna apenas horas
  if (horas > 0 && minutos === 0 && segundos === 0) {
    return `${horas} hora${horas > 1 ? 's' : ''}`;
  }

  // Caso as horas sejam zero, retorna apenas minutos
  if (minutos > 0 && horas === 0 && segundos === 0) {
    return `${minutos} minuto${minutos > 1 ? 's' : ''}`;
  }

  // Se tiver horas e minutos
  if (horas > 0 && minutos > 0) {
    return `${horas} hora${horas > 1 ? 's' : ''} e ${minutos} minuto${minutos > 1 ? 's' : ''}`;
  }

  // Caso tenha apenas minutos (quando segundos são diferentes de zero, mas não influenciam na exibição)
  return `${minutos} minuto${minutos > 1 ? 's' : ''}`;
}

export const pluralizeMedicao = (medicao: string, quantidade: number): string => {
  switch (medicao) {
    case 'kg':
      return quantidade > 1 ? 'kgs' : 'kg';
    case 'unidad':
      return quantidade > 1 ? 'unidades' : 'unidad';
    case 'cucharada':
      return quantidade > 1 ? 'cucharadas' : 'cucharada';
    case 'cucharadita':
      return quantidade > 1 ? 'cucharaditas' : 'cucharadita';
    case 'gramo':
      return quantidade > 1 ? 'gramos' : 'gramo';
    case 'taza':
      return quantidade > 1 ? 'tazas' : 'taza';
    case 'litro':
      return quantidade > 1 ? 'litros' : 'litro';
    case 'mililitro':
      return quantidade > 1 ? 'mililitros' : 'ml';
    case 'pizca':
      return quantidade > 1 ? 'pizcas' : 'pizca';
    case 'diente':
      return quantidade > 1 ? 'dientes' : 'diente';
    default:
      return medicao;
  }
};

export const decimalParaFracao = (decimal: number): string => {
  const tolerancia = 1.0e-6; // Precisão da aproximação
  let numerador = 1;
  let denominador = 1;
  let erro = Math.abs(numerador / denominador - decimal);

  while (erro > tolerancia) {
    if (numerador / denominador < decimal) {
      numerador++;
    } else {
      denominador++;
      numerador = Math.round(decimal * denominador);
    }
    erro = Math.abs(numerador / denominador - decimal);
  }

  return `${numerador}/${denominador}`;
};

export const formatarIngrediente = (ingrediente: IngredienteReceita): string => {
  if (!ingrediente) return '';
  const rawNome = ingrediente.ingrediente?.nome || 'Ingrediente';
  const nome = rawNome.charAt(0).toUpperCase() + rawNome.slice(1);
  const quantidade = Number(ingrediente.quantidade) || 1;
  const medicao = ingrediente.medicao || 'unidad';
  const medicaoPlural = pluralizeMedicao(medicao, quantidade);
  const quantidadeFormatada = (Number.isInteger(quantidade) || quantidade % 1 === 0)
    ? quantidade.toString()
    : decimalParaFracao(quantidade);

  // Se a medição for unidade, omite a palavra "unidad de" quando quantidade for especificada diretamente, ou padroniza
  if (medicao === 'unidad') {
    return `${quantidadeFormatada} ${quantidade > 1 ? 'unidades de' : 'unidad de'} ${nome}`;
  }

  if (medicao === 'pizca') {
    return `${quantidadeFormatada} ${medicaoPlural} de ${nome}`;
  }

  return `${quantidadeFormatada} ${medicaoPlural} de ${nome}`;
};

export const generatePath = (section: string, name: string): string  => {
  // Converter para minúsculas, substituir espaços por underscores, e remover caracteres especiais
  const slug = name
    .toLowerCase()
    .replace(/\s+/g, '_') // Substitui espaços por underscores
    .replace(/[^a-z0-9_]/g, ''); // Remove caracteres especiais

  // Adiciona um número aleatório ao final para garantir unicidade
  const uniqueId = Math.floor(Math.random() * 1000000);

  // Retorna o path no formato desejado
  return `/${section}/${slug}${uniqueId}`;
}

export const formatarHorario = (hora: number, minuto: number): string => {
  // Adiciona zero à esquerda se a hora ou minuto forem menores que 10
  const horaFormatada = hora < 10 ? `0${hora}` : hora;
  const minutoFormatado = minuto < 10 ? `0${minuto}` : minuto;
  
  // Retorna a hora no formato desejado
  return `${horaFormatada}:${minutoFormatado}:00`;
}

export const extrairHorasMinutos = (horaString: string): { horas: number; minutos: number } => {
  // Verifica se a string está no formato esperado
  const regex = /^(\d{2}):(\d{2}):00$/;
  const resultado = horaString.match(regex);

  if (resultado) {
    const horas = parseInt(resultado[1], 10);  // Extrai as horas
    const minutos = parseInt(resultado[2], 10);  // Extrai os minutos
    return { horas, minutos };
  } else {
    throw new Error('Formato de hora inválido. Use o formato {hh}:{mm}:00');
  }
}

export const gerarIdNumerico = (tamanho: number = 6): number => {
  let id = '';
  for (let i = 0; i < tamanho; i++) {
      id += Math.floor(Math.random() * 10); // Gera um número aleatório de 0 a 9
  }
  return parseInt(id);
}

const DEFAULT_SAFE_IMAGE = '/imagens/receitas/pratos_principais.webp';

/**
 * Validates and sanitizes image URLs to block active schemes (javascript:, vbscript:, data:image/svg+xml).
 */
export const safeImageUrl = (url: string | undefined | null, fallback: string = DEFAULT_SAFE_IMAGE): string => {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:image/svg')) {
    return fallback;
  }

  // Allow same-origin relative paths (but reject protocol-relative //evil.com)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  // Allow safe raster data URLs for local offline fallback
  if (
    lower.startsWith('data:image/png;base64,') ||
    lower.startsWith('data:image/jpeg;base64,') ||
    lower.startsWith('data:image/jpg;base64,') ||
    lower.startsWith('data:image/webp;base64,') ||
    lower.startsWith('data:image/gif;base64,')
  ) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return trimmed;
    }
    if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
      return trimmed;
    }
  } catch {
    return fallback;
  }

  return fallback;
};

/**
 * Extracts and strictly validates an 11-character YouTube video ID from an ID or URL.
 */
export const extractYouTubeId = (input: string | undefined | null): string => {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  const patterns = [
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?(?:.*&)?v=([a-zA-Z0-9_-]{11})/,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/(?:embed|shorts|v)\/([a-zA-Z0-9_-]{11})/,
    /(?:https?:\/\/)?youtu\.be\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  }

  return '';
};