// ============================================================================
// CARREGADOR TIPADO DO MOLDE UNIVERSAL
// Todos os dados do cliente vivem exclusivamente em src/data/cliente.json.
// ============================================================================

import rawCliente from './cliente.json';

export interface TemaCliente {
  principal: string;
  brilho: string;
  hover: string;
  borda: string;
  ctaFundo: string;
  ctaTexto: string;
  ctaHoverTexto: string;
}

export interface LogoCliente {
  src: string;
  width: number;
  height: number;
  alt: string;
  headerHeightClass: string;
  footerHeightClass: string;
}

export interface EstudioCliente {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface HeroBarra {
  sloganCurto: string;
  pilares: [string, string, string];
}

export interface IdentidadeCliente {
  nome: string;
  fundador?: string;
  slogan: string;
  moradaRua: string;
  codigoPostal: string;
  localidade: string;
  zonaAtuacao: string;
  tituloSeo: string;
  descricaoSeo: string;
  ogImage: string;
  ogImageAlt: string;
}

export interface HorarioItem {
  dias: string;
  horas: string[];
}

export interface HorarioJsonLdItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface ContactosCliente {
  telefoneDisplay: string;
  telefoneHref: string;
  whatsappNumero: string;
  email?: string;
  whatsappMensagemHero: string;
  whatsappMensagemFlutuante: string;
  instagramUrl?: string;
  instagramHandle?: string;
  facebookUrl?: string;
  facebookHandle?: string;
  moradaLinha: string;
  googleMapsUrl: string;
  googleReviewsUrl: string;
  horario: HorarioItem[];
  horariosJsonLd: HorarioJsonLdItem[];
  horarioCurto: string;
  notaAtendimento?: string;
  livroReclamacoesUrl?: string;
}

export interface HeroCliente {
  eyebrow: string;
  titulo: string;
  subtitulo: string;
  imagemFundo: string;
  imagemAlt: string;
  ctaPrincipal: string;
  ctaWhatsapp: string;
}

export interface SectionInfo {
  eyebrow: string;
  titulo: string;
  subtitulo?: string;
}

export interface ServicoItem {
  /** Âncora SEO local: id do cartão e valor no configurador. */
  id: string;
  numero: string;
  titulo: string;
  duracao: string;
  /** Preço em destaque opcional (ex.: "Desde 45€"). */
  precoDestaque?: string;
  /** Minutos [mín, máx] para a estimativa; null = sob consulta. */
  duracaoMinutos: [number, number] | null;
  /** Ids de serviços já incluídos neste (não somam tempo). */
  inclui?: string[];
  descricao: string;
}

export interface OpcaoConfigurador {
  id: string;
  label: string;
  minutos?: [number, number];
  sobConsulta?: boolean;
  fator?: number;
}

export interface ParAntesDepois {
  id: string;
  numero: string;
  titulo: string;
  viatura?: string;
  descricao: string;
  imagemAntes: string;
  imagemDepois: string;
  altAntes: string;
  altDepois: string;
}

export interface FotoGaleria {
  src: string;
  alt: string;
  titulo: string;
  detalhe: string;
}

export interface VideoEstudioItem {
  id: string;
  numero: string;
  src: string;
  poster: string;
  titulo: string;
  viatura?: string;
  descricao: string;
}

export interface IndicadorSobre {
  valor: string;
  legenda: string;
}

export interface SobreCliente {
  eyebrow: string;
  titulo: string;
  paragrafos: string[];
  indicadores: IndicadorSobre[];
}

export interface DestaqueAvaliacao {
  numero: string;
  titulo: string;
  texto: string;
}

export interface AvaliacoesCliente {
  notaMedia: string;
  notaSchema: number;
  totalAvaliacoes: number;
  eyebrow: string;
  titulo: string;
  subtitulo: string;
  destaques: DestaqueAvaliacao[];
}

export interface ConfiguradorCliente {
  eyebrow: string;
  titulo: string;
  subtitulo: string;
  servicoPadrao: string;
  placeholderNome?: string;
  placeholderViatura?: string;
  portes: OpcaoConfigurador[];
  extras: OpcaoConfigurador[];
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface BlocoFooterExtra {
  titulo: string;
  linhas: string[];
}

export interface RodapeCliente {
  pagamentos?: string[];
  blocoFooterExtra?: BlocoFooterExtra;
  notaRascunho?: string;
}

export interface RedeSocialInfo {
  plataforma: 'Instagram' | 'Facebook';
  url: string;
  handle?: string;
}

export interface ClienteConfig {
  slug: string;
  siteUrl: string;
  workerName: string;
  monogramaFavicon: string;
  tema: TemaCliente;
  logo: LogoCliente;
  estudio: EstudioCliente;
  heroBarra: HeroBarra;
  identidade: IdentidadeCliente;
  contactos: ContactosCliente;
  hero: HeroCliente;
  servicosInfo: Required<SectionInfo>;
  servicos: ServicoItem[];
  antesDepoisInfo: Required<SectionInfo>;
  antesDepois: ParAntesDepois[];
  videosInfo: Required<SectionInfo>;
  videosEstudio: VideoEstudioItem[];
  galeriaInfo: Required<SectionInfo>;
  galeria: FotoGaleria[];
  sobre: SobreCliente;
  avaliacoes: AvaliacoesCliente;
  configurador: ConfiguradorCliente;
  faqInfo: Pick<SectionInfo, 'eyebrow' | 'titulo'>;
  faq: FaqItem[];
  rodape: RodapeCliente;
}

export const cliente: ClienteConfig = rawCliente as unknown as ClienteConfig;

export function getRedesSociais(contactos: ContactosCliente): RedeSocialInfo[] {
  const cleanUrl = (url?: string): string => {
    const t = url?.trim() ?? '';
    return t && t !== '#' ? t : '';
  };
  const redes: RedeSocialInfo[] = [];
  const igUrl = cleanUrl(contactos.instagramUrl);
  if (igUrl) {
    redes.push({
      plataforma: 'Instagram',
      url: igUrl,
      handle: contactos.instagramHandle?.trim() || undefined,
    });
  }
  const fbUrl = cleanUrl(contactos.facebookUrl);
  if (fbUrl) {
    redes.push({
      plataforma: 'Facebook',
      url: fbUrl,
      handle: contactos.facebookHandle?.trim() || undefined,
    });
  }
  return redes;
}

export function getRedeSocialPrincipal(contactos: ContactosCliente): RedeSocialInfo | null {
  return getRedesSociais(contactos)[0] ?? null;
}

export default cliente;
