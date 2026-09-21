/**
 * Utilitário central de gerenciamento de upload de arquivos.
 * Tenta enviar ao servidor Express local (http://localhost:3000/upload).
 * Se o servidor estiver indisponível ou ocorrer erro de rede,
 * realiza fallback transparente para Base64/Blob URL,
 * permitindo que a aplicação funcione 100% offline ou sem o backend ativo.
 */

const API_BASE_URL = "http://localhost:3000";

export async function uploadImages(files: File[]): Promise<string[]> {
  if (!files || files.length === 0) return [];

  const formData = new FormData();
  files.forEach((file) => formData.append("images", file));

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data.files && Array.isArray(data.files)) {
        return data.files.map((f: { url: string } | string) => (typeof f === "string" ? f : f.url));
      }
    }
  } catch {
    console.warn("Backend local offline ou não acessível. Usando armazenamento local de imagem (DataURL fallback).");
  }

  // Fallback: Converte os arquivos para DataURL (base64) persistível no localStorage
  return Promise.all(
    files.map(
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
