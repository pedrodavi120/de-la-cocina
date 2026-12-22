import { Categoria, Ingrediente, Receitas } from "./types";

/**
 * Cliente REST central para o backend Java 17 / Spring Boot (De La Cocina API).
 * Mantém fallback transparente para localStorage/DataURL quando a API não está acessível,
 * garantindo execução tanto em modo Full Stack quanto em preview estático offline.
 */

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

const DEFAULT_TIMEOUT_MS = 4000;

export interface BootstrapPayload {
  categorias: Categoria[];
  receitas: Receitas[];
  ingredientes: Ingrediente[];
}

export interface ContatoPayload {
  nome: string;
  apelido?: string;
  email: string;
  mensagem: string;
}

export interface ContatoResponse {
  id: number;
  message: string;
  criadoEm: string;
}

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchBootstrap(): Promise<BootstrapPayload | null> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/bootstrap`, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const payload = await response.json();
    if (payload && Array.isArray(payload.categorias) && Array.isArray(payload.receitas) && Array.isArray(payload.ingredientes)) {
      return payload as BootstrapPayload;
    }
    return null;
  } catch {
    return null;
  }
}

export async function createReceita(receita: Omit<Receitas, "id"> | Receitas): Promise<Receitas | null> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/receitas`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(receita),
    });
    if (!response.ok) return null;
    return (await response.json()) as Receitas;
  } catch {
    return null;
  }
}

export async function updateReceita(id: number, receita: Partial<Receitas>): Promise<Receitas | null> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/receitas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(receita),
    });
    if (!response.ok) return null;
    return (await response.json()) as Receitas;
  } catch {
    return null;
  }
}

export async function deleteReceita(id: number): Promise<boolean> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/receitas/${id}`, {
      method: "DELETE",
    });
    return response.ok || response.status === 404;
  } catch {
    return false;
  }
}

export async function createIngrediente(ingrediente: Omit<Ingrediente, "id">): Promise<Ingrediente | null> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/ingredientes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(ingrediente),
    });
    if (!response.ok) return null;
    return (await response.json()) as Ingrediente;
  } catch {
    return null;
  }
}

export async function updateIngrediente(id: number, ingrediente: Partial<Ingrediente>): Promise<Ingrediente | null> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/ingredientes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(ingrediente),
    });
    if (!response.ok) return null;
    return (await response.json()) as Ingrediente;
  } catch {
    return null;
  }
}

export async function deleteIngrediente(id: number): Promise<boolean> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/ingredientes/${id}`, {
      method: "DELETE",
    });
    return response.ok || response.status === 404;
  } catch {
    return false;
  }
}

export async function sendContactMessage(payload: ContatoPayload): Promise<{ ok: boolean; offline?: boolean; error?: string; data?: ContatoResponse }> {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/v1/contato`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = (await response.json()) as ContatoResponse;
      return { ok: true, data };
    }

    const problem = await response.json().catch(() => null);
    return {
      ok: false,
      error: problem?.detail || "No se pudo enviar el mensaje. Verifica los campos e intenta nuevamente.",
    };
  } catch {
    return { ok: true, offline: true };
  }
}

export async function uploadImages(files: File[]): Promise<string[]> {
  if (!files || files.length === 0) return [];

  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
  const safeFiles = files.filter((file) => allowedTypes.has(file.type));

  if (safeFiles.length === 0) {
    throw new Error("Solo se permiten imágenes JPEG, PNG, WebP o GIF.");
  }

  const formData = new FormData();
  safeFiles.forEach((file) => formData.append("images", file));

  try {
    const response = await fetchWithTimeout(
      `${API_BASE_URL}/api/v1/uploads`,
      {
        method: "POST",
        body: formData,
      },
      6000
    );

    if (response.ok) {
      const data = await response.json();
      if (data.files && Array.isArray(data.files)) {
        return data.files.map((f: { url: string } | string) => (typeof f === "string" ? f : f.url));
      }
    }
  } catch {
    console.warn("Backend Java offline o inaccesible. Usando fallback local (DataURL).");
  }

  // Fallback: Converte apenas arquivos raster validados para DataURL persistível no localStorage
  return Promise.all(
    safeFiles.map(
      (file) =>
        new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.readAsDataURL(file);
        })
    )
  );
}
