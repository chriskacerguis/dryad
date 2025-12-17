/**
 * DRYAD Radio Authentication Sheet Generator
 * 
 * Generates a DRYAD-style authentication matrix used for
 * authenticating radio communications.
 */

// Column labels (A-Y, excluding letters that look like numbers)
const COLUMN_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 
                       'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 
                       'W', 'X', 'Y', 'Z'];

// Row labels (typically days 1-31 for a month)
const ROW_COUNT = 31;

// Characters used in the authentication codes (exclude confusing chars)
const AUTH_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

// Phonetic alphabet for reference
const PHONETIC_ALPHABET = {
    'A': 'ALPHA', 'B': 'BRAVO', 'C': 'CHARLIE', 'D': 'DELTA',
    'E': 'ECHO', 'F': 'FOXTROT', 'G': 'GOLF', 'H': 'HOTEL',
    'I': 'INDIA', 'J': 'JULIET', 'K': 'KILO', 'L': 'LIMA',
    'M': 'MIKE', 'N': 'NOVEMBER', 'O': 'OSCAR', 'P': 'PAPA',
    'Q': 'QUEBEC', 'R': 'ROMEO', 'S': 'SIERRA', 'T': 'TANGO',
    'U': 'UNIFORM', 'V': 'VICTOR', 'W': 'WHISKEY', 'X': 'X-RAY',
    'Y': 'YANKEE', 'Z': 'ZULU'
};

/**
 * Simple seeded random number generator
 */
class SeededRandom {
    constructor(seed) {
        this.seed = seed || Date.now();
    }

    next() {
        this.seed = (this.seed * 1103515245 + 12345) & 0x7fffffff;
        return this.seed / 0x7fffffff;
    }

    nextInt(min, max) {
        return Math.floor(this.next() * (max - min + 1)) + min;
    }

    shuffle(array) {
        const result = [...array];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(this.next() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }
}

/**
 * Generate a random authentication code
 */
function generateAuthCode(rng, length = 2) {
    let code = '';
    for (let i = 0; i < length; i++) {
        code += AUTH_CHARS[rng.nextInt(0, AUTH_CHARS.length - 1)];
    }
    return code;
}

/**
 * Generate the DRYAD matrix
 */
function generateMatrix(rng) {
    const matrix = [];
    
    for (let row = 0; row < ROW_COUNT; row++) {
        const rowData = {
            day: row + 1,
            cells: []
        };
        
        // Generate a unique set of codes for this row
        // Each column maps a letter to a different code
        for (let col = 0; col < COLUMN_LABELS.length; col++) {
            rowData.cells.push({
                column: COLUMN_LABELS[col],
                code: generateAuthCode(rng, 2)
            });
        }
        
        matrix.push(rowData);
    }
    
    return matrix;
}

/**
 * Generate emergency/duress codes
 */
function generateEmergencyCodes(rng) {
    // Generate words that can be used as duress signals
    const duressWords = [
        'CRIMSON', 'SHADOW', 'THUNDER', 'FALCON', 'VIPER',
        'PHOENIX', 'TITAN', 'COBRA', 'STORM', 'EAGLE',
        'HAMMER', 'SHIELD', 'ARROW', 'BLADE', 'DRAGON'
    ];
    
    const emergencyWords = [
        'AVALANCHE', 'BLIZZARD', 'CYCLONE', 'DELTA', 'EXODUS',
        'FLASH', 'GLACIER', 'HAVOC', 'INFERNO', 'JACKPOT',
        'KNOCKOUT', 'LIGHTNING', 'MAYDAY', 'NEUTRON', 'OMEGA'
    ];

    const shuffledDuress = rng.shuffle(duressWords);
    const shuffledEmergency = rng.shuffle(emergencyWords);
    
    return {
        duressCode: {
            word: shuffledDuress[0],
            description: 'Use when under duress/coercion'
        },
        emergencyAuthentication: {
            word: shuffledEmergency[0],
            description: 'Emergency authentication word'
        },
        compromisedCode: {
            word: shuffledDuress[1],
            description: 'Indicates DRYAD sheet is compromised'
        },
        allClearCode: {
            word: shuffledEmergency[1],
            description: 'Situation resolved / All clear'
        }
    };
}

/**
 * Generate a complete DRYAD sheet
 */
function generate(seed = null) {
    const rng = new SeededRandom(seed);
    
    // Generate sheet identification
    const sheetId = generateAuthCode(rng, 4);
    const generatedAt = new Date().toISOString();
    
    // Generate validity period (current month by default)
    const now = new Date();
    const validFrom = new Date(now.getFullYear(), now.getMonth(), 1);
    const validTo = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    
    return {
        sheetId: sheetId,
        generatedAt: generatedAt,
        validFrom: validFrom.toISOString().split('T')[0],
        validTo: validTo.toISOString().split('T')[0],
        classification: 'RESTRICTED // DO NOT DISTRIBUTE',
        columnLabels: COLUMN_LABELS,
        matrix: generateMatrix(rng),
        emergencyCodes: generateEmergencyCodes(rng),
        phoneticAlphabet: PHONETIC_ALPHABET
    };
}

module.exports = {
    generate,
    COLUMN_LABELS,
    PHONETIC_ALPHABET
};
