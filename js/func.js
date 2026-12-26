// Base64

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
        
        // 2. Base64 -> Binary String
        const binary = atob(base64);
        
        // 3. Binary -> UTF-8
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

// Sup & sub

const supObj = {
    "0": 0x2070,
    "1": 0x00B9,
    "2": 0x00B2,
    "3": 0x00B3,
    "4": 0x2074,
    "5": 0x2075,
    "6": 0x2076,
    "7": 0x2077,
    "8": 0x2078,
    "9": 0x2079
};

const subObj = {
    "0": 0x2080,
    "1": 0x2081,
    "2": 0x2082,
    "3": 0x2083,
    "4": 0x2084,
    "5": 0x2085,
    "6": 0x2086,
    "7": 0x2087,
    "8": 0x2088,
    "9": 0x2089
};

export function toSup(str) {
    let result = [];
    for (const i of str) {
        const res = supObj[i];
        result.push(res==undefined?i:String.fromCharCode(res));
    }
    return result;
}

export function toSub(str) {
    let result = [];
    for (const i of str) {
        const res = subObj[i];
        result.push(res==undefined?i:String.fromCharCode(res));
    }
    return result;
}

// Morse code

const morseObj = {
    "A": "·−",
    "B": "−···",
    "C": "−·−·",
    "D": "−··",
    "E": "·",
    "F": "··−·",
    "G": "−−·",
    "H": "····",
    "I": "··",
    "J": "·−−−",
    "K": "−·−",
    "L": "·−··",
    "M": "−−",
    "N": "−·",
    "O": "−−−",
    "P": "·−−·",
    "Q": "−−·−",
    "R": "·−·",
    "S": "···",
    "T": "−",
    "U": "··−",
    "V": "···−",
    "W": "·−−",
    "X": "−··−",
    "Y": "−·−−",
    "Z": "−−··",
    "0": "−−−−−",
    "1": "·−−−−",
    "2": "··−−−",
    "3": "···−−",
    "4": "····−",
    "5": "·····",
    "6": "−····",
    "7": "−−···",
    "8": "−−−··",
    "9": "−−−−·",
    ".": "·−·−·−",
    ",": "−−··−−",
    "?": "··−−··",
    "'": "·−−−−·",
    "!": "−·−·−−",
    "/": "−··−·",
    "(": "−·−·−",
    ")": "−·−·−−",
    ":": "−−−···",
    ";": "−·−·−·",
    "=": "−···−",
    "+": "·−·−·",
    "-": "−····−",
    '"': "·−··−·",
    "$": "···−··−",
    "_": "··−−·−"
};

export function toMorse(str) {
    let result = [];
    for (const i of str) {
        let res = subObj[i];
        if (res === undefined) {
            const a = codePointAt(i);
            const b = a.toString(2);
            res = b.replace(/0/g, ".").replace(/1/g, "-");
        }
        result.push(res);
    }
    return result.join("/");
}

// Time

export function getNow() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const date = `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())}`;
    
    return [time, date];
}

// Random

export function randint(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}






// Abandon

/*
export function toSup(str) {
    let result = [];
    for (const i of str) {
        if ("0456789".includes(i)) {
            const val = parseInt(i, 10);
            const code = String.fromCharCode(0x2070 + val);
            result.push(code);
        } else if ("123".includes(i)) {
            const val = parseInt(i, 10);
            const code = 
        }
    }
}
*/

