export function str2b64(str) {
    // 1. Parse special chars, translate to UTF-8
    const encoder = new TextEncoder();
    const bytes = encoder.encode(str);
    
    // 2. Translate to common Base64
    let binary = '';
    bytes.forEach(b => binary += String.fromCharCode(b));
    let base64 = btoa(binary);
    
    // 3. Add \n per 76 chars
    return base64.replace(/(.{76})/g, '$1\n').trim();
}

export function b642str(input) {
  try {
    if (typeof input !== 'string' || input.length === 0) {
      return null;
    }

    // 1. Auto-complete Base64 padding (=)
    let base64 = input.replace(/[^A-Za-z0-9+/=]/g, '');
    const mod = base64.length % 4;
    if (mod === 1) {
      return null; // Invalid Base64
    }
    if (mod === 2) base64 += '==';
    if (mod === 3) base64 += '=';

    // 2. Base64 -> Binat
    const binary = atob(base64);

    // 3. 二进制 → UTF-8
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const decoder = new TextDecoder('utf-8', { fatal: false });
    return decoder.decode(bytes);
  } catch (e) {
    return null;
  }
}
