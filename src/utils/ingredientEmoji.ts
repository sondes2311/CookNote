/**
 * Retourne l'emoji correspondant à un nom d'ingrédient.
 * Recherche insensible à la casse sur les mots-clés.
 */

const emojiMap: { keywords: string[]; emoji: string }[] = [

    // Pâtes & céréales
    { keywords: ["pâtes", "spaghetti", "lasagne", "ravioli"], emoji: "🍝" },
    { keywords: ["riz"], emoji: "🍚" },
    { keywords: ["semoule", "couscous"], emoji: "🫙" },
    { keywords: ["farine"], emoji: "🌾" },
    { keywords: ["pain", "toast", "bruschetta", "tortilla", "wrap", "brick", "filo"], emoji: "🍞" },
    { keywords: ["flocons d'avoine", "granola", "céréales", "avoine"], emoji: "🥣" },
    { keywords: ["levure"], emoji: "🧪" },

    // Protéines
    { keywords: ["thon"], emoji: "🐟" },
    { keywords: ["poulet", "blanc de poulet", "filet de poulet", "cuisse"], emoji: "🍗" },
    { keywords: ["agneau"], emoji: "🥩" },
    { keywords: ["bœuf", "viande"], emoji: "🥩" },
    { keywords: ["œuf", "oeufs", "œufs"], emoji: "🥚" },
    { keywords: ["fromage", "feta", "ricotta", "mascarpone", "parmesan", "fromage râpé"], emoji: "🧀" },
    { keywords: ["yaourt", "crème"], emoji: "🥛" },
    { keywords: ["lait"], emoji: "🥛" },
    { keywords: ["beurre"], emoji: "🧈" },

    // Légumes
    { keywords: ["tomate"], emoji: "🍅" },
    { keywords: ["oignon"], emoji: "🧅" },
    { keywords: ["ail"], emoji: "🧄" },
    { keywords: ["carotte"], emoji: "🥕" },
    { keywords: ["pomme de terre", "pommes de terre"], emoji: "🥔" },
    { keywords: ["courgette"], emoji: "🥒" },
    { keywords: ["concombre"], emoji: "🥒" },
    { keywords: ["poivron"], emoji: "🫑" },
    { keywords: ["épinard"], emoji: "🥬" },
    { keywords: ["laitue", "salade"], emoji: "🥗" },
    { keywords: ["maïs"], emoji: "🌽" },
    { keywords: ["pois chiche"], emoji: "🫘" },
    { keywords: ["lentille"], emoji: "🫘" },
    { keywords: ["avocat"], emoji: "🥑" },
    { keywords: ["basilic", "persil", "ciboulette", "sauge", "herbe"], emoji: "🌿" },
    { keywords: ["olives"], emoji: "🫒" },

    // Fruits
    { keywords: ["pomme"], emoji: "🍎" },
    { keywords: ["banane"], emoji: "🍌" },
    { keywords: ["orange"], emoji: "🍊" },
    { keywords: ["citron"], emoji: "🍋" },
    { keywords: ["fraise"], emoji: "🍓" },
    { keywords: ["datte"], emoji: "🌴" },

    // Condiments & sauces
    { keywords: ["huile"], emoji: "🫗" },
    { keywords: ["harissa"], emoji: "🌶️" },
    { keywords: ["sauce tomate", "concentré de tomate", "tomates concassées"], emoji: "🍅" },
    { keywords: ["béchamel"], emoji: "🥣" },
    { keywords: ["sel"], emoji: "🧂" },
    { keywords: ["cumin", "paprika", "cannelle", "carvi", "ras el-hanout", "épice"], emoji: "🌶️" },
    { keywords: ["miel"], emoji: "🍯" },
    { keywords: ["vanille"], emoji: "🫙" },
    { keywords: ["cacao", "chocolat"], emoji: "🍫" },

    // Pâtisserie
    { keywords: ["sucre"], emoji: "🍬" },
    { keywords: ["biscuit", "pépite"], emoji: "🍪" },
    { keywords: ["amande", "noix", "raisin sec"], emoji: "🥜" },
    { keywords: ["café"], emoji: "☕" },
    { keywords: ["gélatine"], emoji: "🧪" },
    { keywords: ["compote", "pâte de datte", "pâte brisée", "feuille de filo"], emoji: "🫙" },
    { keywords: ["eau de fleur d'oranger", "fleur d'oranger"], emoji: "🌸" },

    // Liquides
    { keywords: ["eau"], emoji: "💧" },
    { keywords: ["jus de citron"], emoji: "🍋" },
]

export function getIngredientEmoji(name: string): string {

    const lower = name.toLowerCase()

    for (const entry of emojiMap) {
        for (const keyword of entry.keywords) {
            if (lower.includes(keyword)) {
                return entry.emoji
            }
        }
    }

    return "🥄"
}
