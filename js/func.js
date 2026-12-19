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

