import { describe, expect, it } from 'vitest';
import {
  extractYouTubeId,
  formatarIngrediente,
  formatarTempo,
  safeImageUrl,
} from '../utils';

describe('formatarTempo', () => {
  it('formats exact hours and minutes', () => {
    expect(formatarTempo('02:00:00')).toBe('2 horas');
    expect(formatarTempo('01:00:00')).toBe('1 hora');
    expect(formatarTempo('00:45:00')).toBe('45 minutos');
    expect(formatarTempo('01:30:00')).toBe('1 hora e 30 minutos');
  });
});

describe('formatarIngrediente', () => {
  it('pluralizes units and formats decimals as fractions', () => {
    expect(
      formatarIngrediente({
        ingrediente: { nome: 'cebolla', imagemURL: '/imagens/ingredientes/cebolla.webp' },
        quantidade: 2,
        medicao: 'unidad',
      })
    ).toBe('2 unidades de Cebolla');

    expect(
      formatarIngrediente({
        ingrediente: { nome: 'aceite de oliva', imagemURL: '/imagens/ingredientes/cebolla.webp' },
        quantidade: 0.5,
        medicao: 'taza',
      })
    ).toBe('1/2 taza de Aceite de oliva');
  });
});

describe('safeImageUrl', () => {
  it('allows relative paths, https URLs, localhost, and raster data URLs', () => {
    expect(safeImageUrl('/imagens/receitas/empanadas.webp')).toBe('/imagens/receitas/empanadas.webp');
    expect(safeImageUrl('https://images.unsplash.com/photo-1')).toBe('https://images.unsplash.com/photo-1');
    expect(safeImageUrl('http://localhost:8080/uploads/abc.png')).toBe('http://localhost:8080/uploads/abc.png');
    expect(safeImageUrl('data:image/png;base64,iVBORw0KGgo=')).toBe('data:image/png;base64,iVBORw0KGgo=');
  });

  it('blocks javascript:, vbscript:, protocol-relative, and SVG data URLs', () => {
    const fallback = '/imagens/receitas/pratos_principais.webp';
    expect(safeImageUrl('javascript:alert(1)')).toBe(fallback);
    expect(safeImageUrl('vbscript:msgbox(1)')).toBe(fallback);
    expect(safeImageUrl('data:image/svg+xml,<svg onload=alert(1)>')).toBe(fallback);
    expect(safeImageUrl('//evil.example.com/a.png')).toBe(fallback);
  });
});

describe('extractYouTubeId', () => {
  it('accepts raw 11-char IDs and standard YouTube URLs', () => {
    expect(extractYouTubeId('ldw_YCjtMfo')).toBe('ldw_YCjtMfo');
    expect(extractYouTubeId('https://www.youtube.com/watch?v=ldw_YCjtMfo&t=10')).toBe('ldw_YCjtMfo');
    expect(extractYouTubeId('https://youtu.be/ldw_YCjtMfo')).toBe('ldw_YCjtMfo');
    expect(extractYouTubeId('https://www.youtube.com/embed/ldw_YCjtMfo')).toBe('ldw_YCjtMfo');
  });

  it('rejects invalid or malicious strings', () => {
    expect(extractYouTubeId('javascript:alert(1)')).toBe('');
    expect(extractYouTubeId('https://evil.com/watch?v=ldw_YCjtMfo')).toBe('');
    expect(extractYouTubeId('short')).toBe('');
  });
});
