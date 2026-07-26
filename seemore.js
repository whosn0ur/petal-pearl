//NAVBAR FUNCTIONS
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const sidebarCategories = document.querySelectorAll('.sidebar-category');
    
    // Toggle sidebar function
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        // Only toggle the overlay, not the darkening effect
        overlay.classList.toggle('active');
    }
    
    // Event listeners
    menuToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);
    
    // Make categories active on click
    sidebarCategories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all categories
            sidebarCategories.forEach(cat => {
                cat.classList.remove('active');
            });
            
            // Add active class to clicked category
            this.classList.add('active');
        });
    });
});
    
const foundationProducts = [
    
        {
    id: "foundation1",
    brand: "Attitude",
    name: "ATTITUDE Oceanly Foundation Stick",
    price: 1625.00,
    priceFrom: 1912.00,
    image: "/images/makeup/attitude-oceanly-foundation-stick-cream-12g_1.jpg",
    shortDescription: "Creamy foundation stick for seamless application",
    description: "The ATTITUDE Oceanly Foundation Stick provides buildable coverage with a natural finish. This 12g cream stick glides on smoothly for effortless application and blending.",
    benefits: ["Creamy texture", "Buildable coverage", "Travel-friendly stick format", "Natural finish"],
    howToUse: "Apply directly to clean skin and blend with fingertips, a brush, or sponge. Build coverage as needed.",
    inStock: true
    },
    {
    id: "foundation2",
    brand: "Catrice",
    name: "Catrice Soft Glam Filter Fluid Glow Booster 010 Fair-Light 30ml",
    price: 438.00,
    priceFrom: 584.00,
    image: "/images/makeup/catrice-soft-glam-filter-fluid-glow-booster-010-fair-light-30ml_1.png",
    shortDescription: "Illuminating fluid foundation for a filtered effect",
    description: "The Catrice Soft Glam Filter Fluid Glow Booster in shade 010 Fair-Light creates a soft-focus effect on the skin. This 30ml liquid formula blurs imperfections while adding a subtle luminosity.",
    benefits: ["Creates filtered skin effect", "Adds subtle glow", "Blurs imperfections", "Lightweight formula"],
    howToUse: "Apply a small amount to face and blend with a damp sponge or foundation brush. Can be worn alone or mixed with foundation.",
    inStock: true
    },
    {
    id: "foundation3",
    brand: "CHANEL",
    name: "CHANEL Les Beiges Healthy Glow Foundation",
    price: 2616.00,
    priceFrom: 4025.00,
    image: "/images/makeup/chanel-les-beiges-healthy-glow-foundation-b10-30ml_1.png",
    shortDescription: "Luxurious foundation for a radiant, healthy finish",
    description: "CHANEL Les Beiges Healthy Glow Foundation delivers a natural-looking radiance. This premium foundation evens skin tone while providing a fresh, luminous appearance that looks like your skin, only better.",
    benefits: ["Natural healthy glow", "Medium buildable coverage", "Hydrating formula", "Luxurious texture"],
    howToUse: "Apply with fingertips or foundation brush, starting from the center of the face and blending outward. Layer for additional coverage if desired.",
    inStock: true
    },
];
const showergelProducts = [
    {id: "showergel1",
        brand: "APIVITA",
        name: "APIVITA Tonic Mountain Tea Shower Gel Essential Oils (500ml)",
        price: 1065.00,
        priceFrom: 1265.00,
        image: "/images/products/hand & body/APIVITA Tonic Mountain Tea Shower Gel Essential Oils 500ml(1065).png",
        shortDescription: "A revitalizing shower gel with mountain tea and essential oils, offering antioxidant protection and hydration.",
        description: "APIVITA Tonic Mountain Tea Shower Gel is infused with Greek mountain tea and essential oils, offering powerful antioxidant benefits while gently cleansing the skin. The formula hydrates, protects, and energizes the skin with a fresh, herbal scent.",
        benefits: ["Antioxidant protection", "Moisturizing and refreshing", "Infused with natural essential oils"],
        howToUse: "Apply to wet skin, lather gently, and rinse thoroughly.",
        inStock: true},
    
        {id: "showergel2",
        brand: "Eucerin",
        name: "Eucerin pH5 Shower Oil",
        price: 1142.00,
        priceFrom: 1342.00,
        image: "/images/products/hand & body/Eucerin pH5 Shower Oil (1142).png",
        shortDescription: "A nourishing shower oil that protects sensitive and dry skin from moisture loss.",
        description: "Eucerin pH5 Shower Oil is formulated with natural lipids and pH5 Enzyme Protection to strengthen the skin's barrier, preventing dryness and irritation while leaving the skin feeling smooth and hydrated.",
        benefits: ["Protects sensitive skin", "Maintains skin's moisture balance", "Soap-free and gentle formula"],
        howToUse: "Apply to damp skin, massage gently, and rinse off thoroughly.",
        inStock: true},
    
        {id: "showergel3",
        brand: "Bioderma",
        name: "Bioderma Atoderm Huile de Douche Ultra-Nourishing Shower Oil",
        price: 479.00,
        priceFrom: 659.00,
        image: "/images/products/hand & body/Bioderma Atoderm Huile de Douche Ultra-Nourishing Shower Oil (479).png",
        shortDescription: "A soothing and ultra-nourishing shower oil for very dry and sensitive skin.",
        description: "Bioderma Atoderm Huile de Douche is enriched with skin-replenishing ingredients, offering 24-hour hydration while soothing irritation and dryness. Its non-greasy formula leaves skin feeling soft and protected.",
        benefits: ["Intensely nourishes and hydrates", "24-hour moisture retention", "Soap-free and non-greasy"],
        howToUse: "Apply to damp skin, massage gently, then rinse off thoroughly.",
        inStock: true},
    
];

const scrubsProducts=[
    {id: "bodyscrub1",
        brand: "AVUVA",
        name: "AVUVA Vanilla Body Scrub",
        price: 455.00,
        priceFrom: 565.00,
        image: "/images/products/hand & body/AVUVA vanilla body scrub.png",
        shortDescription: "A creamy vanilla-scented body scrub for smooth and nourished skin.",
        description: "AVUVA Vanilla Body Scrub is infused with natural exfoliants and nourishing ingredients to remove dead skin cells while keeping your skin hydrated and soft. The sweet vanilla fragrance adds a relaxing touch to your skincare routine.",
        benefits: ["Gently exfoliates and smooths skin", "Moisturizing formula", "Sweet vanilla scent"],
        howToUse: "Massage onto damp skin in circular motions, then rinse off.",
        inStock: true},
    
        {id: "bodyscrub2",
        brand: "Caudalie",
        name: "Caudalie Vinosculpt Crushed Cabernet Scrub (250g)",
        price: 1920.00,
        priceFrom: 2125.00,
        image: "/images/products/hand & body/Caudalie Vinosculpt Crushed Cabernet Scrub 250g (1920).png",
        shortDescription: "A luxurious exfoliating scrub with crushed grape seeds and essential oils.",
        description: "Caudalie Vinosculpt Crushed Cabernet Scrub is enriched with crushed grape seeds and six essential oils to deeply exfoliate and smooth the skin, leaving it firm and radiant.",
        benefits: ["Refines and smooths skin texture", "Infused with nourishing essential oils", "Ideal for toning and firming"],
        howToUse: "Apply to damp skin, massage gently, then rinse thoroughly.",
        inStock: true},
    
        {id: "bodyscrub3",
        brand: "Elemis",
        name: "Elemis Frangipani Monoi Salt Glow Scrub (490g)",
        price: 2729.00,
        priceFrom: 3249.00,
        image: "/images/products/hand & body/Elemis Frangipani Monoi Salt Glow Scrub 490g (2792).png",
        shortDescription: "A luxurious salt-based scrub infused with exotic frangipani and monoi oils.",
        description: "Elemis Frangipani Monoi Salt Glow Scrub combines mineral-rich salts with deeply hydrating monoi and frangipani oils to polish the skin while providing intense nourishment and hydration.",
        benefits: ["Exfoliates and nourishes", "Rich, exotic fragrance", "Infused with natural oils"],
        howToUse: "Gently massage onto damp skin and rinse well.",
        inStock: true},
    
];
const bodylotionProducts=[
    {id: "lotion1",
        brand: "Eucerin",
        name: "Eucerin Anti-Pigment Targeted Areas Body Cream (200ml)",
        price: 1700.00,
        priceFrom: 1850.00,
        image: "/images/products/hand & body/Eucerin Anti-Pigment Targeted Areas Body Cream 200ml (1700).png",
        shortDescription: "A body cream designed to target pigmentation issues and provide deep hydration.",
        description: "Eucerin Anti-Pigment Targeted Areas Body Cream effectively reduces pigmentation and dark spots, offering a brighter and more even skin tone. Formulated with Thiamidol and hydrating agents, it nourishes the skin while reducing hyperpigmentation.",
        benefits: ["Reduces pigmentation", "Deeply hydrates", "Improves skin texture"],
        howToUse: "Apply to affected areas twice daily, avoiding direct sun exposure.",
        inStock: true},
    
        {id: "lotion2",
        brand: "La Roche-Posay",
        name: "La Roche-Posay Cicaplast Baume B5+ Ultra-Repairing Soothing Balm",
        price: 780.00,
        priceFrom: 880.00,
        image: "/images/products/hand & body/La Roche-Posay Cicaplast Baume B5+ Ultra-Repairing Soothing Balm(780).png",
        shortDescription: "A multi-purpose soothing balm for sensitive and irritated skin.",
        description: "La Roche-Posay Cicaplast Baume B5+ helps repair and soothe dry, irritated, and sensitive skin. Enriched with Panthenol and Madecassoside, it promotes skin barrier recovery and hydration.",
        benefits: ["Soothes irritation", "Repairs skin barrier", "Hydrates deeply"],
        howToUse: "Apply generously to affected areas as needed.",
        inStock: true},
    
        {id: "lotion3",
        brand: "Nivea",
        name: "Nivea In-Shower 5-In-1 Body Moisturizer for Dry Skin (250ml)",
        price: 421.00,
        priceFrom: 359.00,
        image: "/images/products/hand & body/Nivea In-Shower 5-In-1 Body Moisturizer for Dry Skin 250ml(421).png",
        shortDescription: "A moisturizing shower lotion designed for dry skin.",
        description: "Nivea In-Shower 5-In-1 Body Moisturizer provides instant hydration and softness to dry skin. Its water-activated formula absorbs quickly without leaving a sticky residue.",
        benefits: ["Instant hydration", "Non-greasy feel", "Softens skin"],
        howToUse: "Apply on wet skin during showering, then rinse off.",
        inStock: true},
    
];

const deodorantProducts=[
    {id: "deodorant1",
        brand: "Vichy",
        name: "Vichy Deodorant Stress Resist Anti-perspirant Treatment 72h (50ml)",
        price: 920.00,
        priceFrom: 1112.00,
        image: "/images/products/hand & body/Vichy Deodorant Stress Resist Anti-perspirant Treatment 72h 50ml (920).png",
        shortDescription: "A powerful 72-hour anti-perspirant treatment for stress-induced sweating.",
        description: "Vichy Deodorant Stress Resist is a high-performance anti-perspirant designed to combat excessive sweating due to stress. Enriched with Vichy mineralizing water, it provides long-lasting freshness and protection.",
        benefits: ["72-hour protection", "Controls stress-induced sweat", "Gentle on sensitive skin"],
        howToUse: "Apply daily to clean, dry underarms.",
        inStock: true},
    
        {id: "deodorant2",
        brand: "Old Spice",
        name: "Old Spice Original Deodorant Stick (50ml)",
        price: 379.00,
        priceFrom: 459.00,
        image: "/images/products/hand & body/Old Spice Original Deodorant Stick 50ml (379).png",
        shortDescription: "A classic men's deodorant stick with a long-lasting fresh scent.",
        description: "Old Spice Original Deodorant Stick provides all-day freshness and odor protection with its signature masculine scent.",
        benefits: ["Long-lasting freshness", "Classic Old Spice scent", "Easy-to-apply stick formula"],
        howToUse: "Apply directly to underarms as needed.",
        inStock: true},
    
        {id: "deodorant3",
        brand: "SVR",
        name: "SVR Spirial Anti-Perspirant Deodorant Roll-On 48h",
        price: 568.00,
        priceFrom: 668.00,
        image: "/images/products/hand & body/SVR Spirial Anti-Perspirant Deodorant Roll-On 48h (568).png",
        shortDescription: "A high-tolerance deodorant for long-lasting sweat and odor control.",
        description: "SVR Spirial Anti-Perspirant Deodorant provides 48-hour protection against sweat and odor, making it ideal for sensitive skin.",
        benefits: ["48-hour protection", "Suitable for sensitive skin", "Anti-odor and anti-humidity"],
        howToUse: "Apply to clean, dry skin every morning.",
        inStock: true},
    
];
const bodyoilProducts=[
    {id: "bodyoil1",
        brand: "Vaseline",
        name: "Vaseline Cocoa Radiant Body Oil",
        price: 355.00,
        priceFrom: 435.00,
        image: "/images/products/hand & body/Vaseline Cocoa Radiant Body Oil (355).png",
        shortDescription: "A nourishing body oil infused with pure cocoa butter for radiant skin.",
        description: "Vaseline Cocoa Radiant Body Oil deeply hydrates and locks in moisture, leaving skin soft and glowing. Formulated with cocoa butter, it absorbs quickly without feeling greasy.",
        benefits: ["Deep hydration", "Non-greasy formula", "Enhances skin radiance"],
        howToUse: "Apply a few drops to damp skin and massage gently.",
        inStock: true},
    
        {id: "bodyoil2",
        brand: "Johnson's",
        name: "Johnson's Baby Oil",
        price: 130.00,
        priceFrom: 259.00,
        image: "/images/products/hand & body/Johnson's Baby Oil (130).png",
        shortDescription: "A gentle baby oil that locks in up to 10x more moisture for soft skin.",
        description: "Johnson's Baby Oil is specially formulated to protect delicate skin by forming a silky barrier that locks in moisture. Ideal for baby massage and adult skin hydration.",
        benefits: ["Locks in moisture", "Mild and gentle", "Great for baby massage"],
        howToUse: "Apply to damp skin to retain moisture.",
        inStock: true},
    
        {id: "bodyoil3",
        brand: "Silk",
        name: "Silk Body Oil",
        price: 300.00,
        priceFrom: 359.00,
        image: "/images/products/hand & body/Silk Body Oil (300).png",
        shortDescription: "A luxurious body oil for soft, smooth skin.",
        description: "Silk Body Oil provides deep hydration with a silky smooth finish, making it perfect for daily use and glowing skin.",
        benefits: ["Intense moisture", "Silky smooth texture", "Lightweight formula"],
        howToUse: "Apply generously to skin and massage until fully absorbed.",
        inStock: true},
        
];

const bodyhairProducts=[
    {id: "hairremoval1",
        brand: "Intea",
        name: "Intea Body Hair Lightening Lotion (100ml)",
        price: 942.00,
        priceFrom: 1142.00,
        image: "/images/products/hand & body/Intea Body Hair Lightening Lotion 100ml (942).png",
        shortDescription: "A gentle lightening lotion for body hair, providing a natural sun-kissed effect.",
        description: "Intea Body Hair Lightening Lotion gradually lightens body hair, giving a natural, sun-lightened effect without the need for bleaching.",
        benefits: ["Gradually lightens hair", "No harsh bleaching", "Easy to use"],
        howToUse: "Apply to dry hair and leave on for the recommended time before rinsing.",
        inStock: true},
    
        {id: "hairremoval2",
        brand: "Finishing Touch",
        name: "Finishing Touch Flawless™ Brows Hair Remover",
        price: 1115.00,
        priceFrom: 1315.00,
        image: "/images/products/hand & body/Finishing Touch Flawless™ Brows Hair Remover (1115).png",
        shortDescription: "A precise eyebrow hair remover for flawless grooming.",
        description: "Finishing Touch Flawless™ Brows Hair Remover is designed to gently remove unwanted eyebrow hair with precision and ease.",
        benefits: ["Pain-free hair removal", "Precision trimming", "Portable and easy to use"],
        howToUse: "Glide the device over unwanted hair to remove with precision.",
        inStock: true},
    
        {id: "hairremoval3",
        brand: "La Cabine",
        name: "La Cabine Flash Body Hair Inhibitor Concentrated Ampoules",
        price: 146.00,
        priceFrom: 240.00,
        image: "/images/products/hand & body/La Cabine Flash Body Hair Inhibitor Concentrated Ampoules (146).png",
        shortDescription: "Ampoules designed to slow down hair regrowth.",
        description: "La Cabine Flash Body Hair Inhibitor helps reduce hair regrowth over time, making hair thinner and less noticeable.",
        benefits: ["Reduces hair growth", "Thins out hair", "Easy to apply"],
        howToUse: "Apply to hair-free skin daily for optimal results.",
        inStock: true},
    
];
const concealerProducts=[
    {
        id: "concealer1",
        brand: "ATTITUDE",
        name: "ATTITUDE Oceanly Eye Concealer Stick Cream 5.7g",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/concealers/attitude-oceanly-eye-concealer-stick-cream-5-7g_1.jpg",
        shortDescription: "Creamy concealer stick for under-eye areas",
        description: "The ATTITUDE Oceanly Eye Concealer Stick provides buildable coverage with a natural finish. This 5.7g cream stick glides on smoothly for effortless application and blending.",
        benefits: ["Creamy texture", "Buildable coverage", "Travel-friendly stick format", "Natural finish"],
        howToUse: "Apply directly to under-eye area and blend with fingertips, a brush, or sponge. Build coverage as needed.",
        inStock: true
        },
        {
        id: "concealer2",
        brand: "Australian Gold",
        name: "Australian Gold Raysistant Smooth Concealer C03 Dark 4ml",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/concealers/australian-gold-raysistant-smooth-concealer-c03-dark-4ml_1.jpg",
        shortDescription: "Sun-protective liquid concealer for darker skin tones",
        description: "The Australian Gold Raysistant Smooth Concealer provides medium coverage while offering protection against harmful UV rays. This 4ml liquid concealer in shade C03 Dark blends seamlessly with skin.",
        benefits: ["Sun protection", "Smooth application", "Medium coverage", "Suitable for darker skin tones"],
        howToUse: "Apply small dots to areas needing coverage and blend with a concealer brush or fingertips.",
        inStock: true
        },
        {
        id: "concealer3",
        brand: "Bell",
        name: "Bell Hypoallergenic Aloe Eye Concealer 02 Peach SPF25",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/concealers/bell-hypoallergenic-aloe-eye-concealer-02-peach-spf25_1_1.png",
        shortDescription: "Hypoallergenic eye concealer with aloe and SPF25",
        description: "Bell Hypoallergenic Aloe Eye Concealer in shade 02 Peach contains soothing aloe vera and SPF25 protection. This gentle formula helps brighten the under-eye area while providing sun protection.",
        benefits: ["Contains aloe vera", "SPF25 protection", "Hypoallergenic formula", "Brightening peach tone"],
        howToUse: "Gently pat under eyes using ring finger or a concealer brush for a natural brightening effect.",
        inStock: true
        },
];

const blusherProducts=[
    {
        id: "blusher1",
        brand: "A'PIEU",
        name: "A'PIEU Juicy Pang Water Blusher PK02",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/blushers/a-pieu-juicy-pang-water-blusher-pk02_1.jpg",
        shortDescription: "Lightweight water-based liquid blusher",
        description: "A'PIEU Juicy Pang Water Blusher in shade PK02 provides a natural flush of color with its water-based formula. This lightweight liquid blush blends effortlessly for a dewy finish.",
        benefits: ["Water-based formula", "Natural flush", "Buildable color", "Dewy finish"],
        howToUse: "Apply a small amount to the apples of cheeks and blend quickly with fingertips or a makeup sponge.",
        inStock: true
        },
        {
        id: "blusher2",
        brand: "Bellapierre",
        name: "Bellapierre Cosmetics Mineral Blush Suede 4g",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/blushers/bellapierre-cosmetics-mineral-blush-suede-4g_1.jpg",
        shortDescription: "Pure mineral powder blush with natural finish",
        description: "Bellapierre Cosmetics Mineral Blush in shade Suede is a 100% mineral-based powder blush. This 4g mineral blush provides a naturally radiant finish while being gentle on sensitive skin.",
        benefits: ["100% mineral-based", "Gentle on sensitive skin", "Natural radiant finish", "Buildable coverage"],
        howToUse: "Apply with a fluffy blush brush to the apples of cheeks, building intensity as desired.",
        inStock: true
        },
        {
        id: "blusher3",
        brand: "Bell",
        name: "Bell Hypoallergenic Creamy Rouge Glow Stick 01 6.5g",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/blushers/bell-hypoallergenic-creamy-rouge-glow-stick-01-6-5g_1.png",
        shortDescription: "Creamy stick blush for sensitive skin",
        description: "Bell Hypoallergenic Creamy Rouge Glow Stick in shade 01 provides a beautiful flush of color in a convenient stick format. This 6.5g cream blush is specially formulated for sensitive skin types.",
        benefits: ["Hypoallergenic formula", "Creamy texture", "Easy stick application", "Natural glow finish"],
        howToUse: "Apply directly to cheeks and blend with fingertips for a natural flush of color.",
        inStock: true
        },
];

const mascaraProducts=[
    {
        id: "mascara1",
        brand: "Bell",
        name: "Bell Hypoallergenic Aloe Lash Brow Serum 9g",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/mascara/bell-hypoallergenic-aloe-lash-brow-serum-9g.png",
        shortDescription: "Nourishing lash and brow serum with aloe",
        description: "Bell Hypoallergenic Aloe Lash Brow Serum contains soothing aloe to nourish and strengthen lashes and brows. This 9g hypoallergenic formula helps promote healthier, fuller-looking lashes and brows over time.",
        benefits: ["Contains soothing aloe", "Strengthens lashes and brows", "Hypoallergenic formula", "Suitable for sensitive eyes"],
        howToUse: "Apply to clean lashes and brows. For lashes, apply along the lash line like eyeliner. For brows, brush through with the applicator.",
        inStock: true
        },
        {
        id: "mascara2",
        brand: "Bell",
        name: "Bell Hypoallergenic Amazing Lash Waterproof Mascara 01 Extreme Black 11g",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/mascara/bell-hypoallergenic-amazing-lash-waterproof-mascara-01-extreme-black-11g.jpg",
        shortDescription: "Waterproof mascara for sensitive eyes",
        description: "Bell Hypoallergenic Amazing Lash Waterproof Mascara in shade 01 Extreme Black offers intense black color and dramatic volume. This 11g waterproof formula is specially designed for sensitive eyes.",
        benefits: ["Waterproof formula", "Hypoallergenic", "Intense black color", "Volumizing effect"],
        howToUse: "Apply from root to tip using a zigzag motion. For extra volume, apply additional coats before the first coat dries.",
        inStock: true
        },
        {
        id: "mascara3",
        brand: "Bell",
        name: "Bell Hypoallergenic Great Lashes Regenerist Mascara 9g",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/mascara/bell-hypoallergenic-great-lashes-regenerist-mascara-9g.png",
        shortDescription: "Lash-regenerating mascara for sensitive eyes",
        description: "Bell Hypoallergenic Great Lashes Regenerist Mascara contains lash-strengthening ingredients to improve lash health while providing beautiful volume. This 9g hypoallergenic formula is ideal for sensitive eyes.",
        benefits: ["Lash-regenerating formula", "Hypoallergenic ingredients", "Volumizing effect", "Conditions lashes while wearing"],
        howToUse: "Apply from root to tip using a wiggling motion to ensure even coating of each lash.",
        inStock: true
        },
];

const primerProducts=[
    {
        id: "primer1",
        brand: "Bellapierre Cosmetics",
        name: "HD Makeup Primer",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/primer-spray/bellapierre-cosmetics-hd-makeup-primer-30ml.jpg",
        shortDescription: "High-definition makeup primer for flawless application",
        description: "Bellapierre Cosmetics HD Makeup Primer creates the perfect canvas for makeup application. This 30ml primer smooths skin texture and helps makeup last longer.",
        benefits: ["Smooths skin texture", "Extends makeup wear", "Creates flawless base", "Lightweight formula"],
        howToUse: "Apply a small amount to clean, moisturized skin before foundation application.",
        inStock: true
        },
        {
        id: "primer2",
        brand: "Bell Hypoallergenic",
        name: "Moisturizing Primer",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/primer-spray/bell-hypoallergenic-moisturizing-primer-30g.png",
        shortDescription: "Hydrating primer for dry or sensitive skin",
        description: "Bell Hypoallergenic Moisturizing Primer provides hydration while creating a smooth base for makeup application. This 30g formula is suitable for sensitive skin types.",
        benefits: ["Adds hydration", "Suitable for sensitive skin", "Creates smooth base", "Extends makeup wear"],
        howToUse: "Apply to clean, moisturized skin before foundation. Allow to set for 30 seconds before makeup application.",
        inStock: true
        },
        {
        id: "primer3",
        brand: "Bell Hypoallergenic",
        name: "Anti-Redness Primer",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/primer-spray/bell-hypoallergenic-anti-redness-primer-30g.png",
        shortDescription: "Color-correcting primer that reduces redness",
        description: "Bell Hypoallergenic Anti-Redness Primer neutralizes redness and creates an even skin tone before makeup application. This 30g formula is gentle enough for sensitive skin.",
        benefits: ["Neutralizes redness", "Color-correcting formula", "Suitable for sensitive skin", "Creates even base"],
        howToUse: "Apply a thin layer to clean skin, focusing on areas with redness. Allow to set before applying foundation.",
        inStock: true
        },
];

const highlighterProducts=[
    {
        id: "highlighter1",
        brand: "maybelline",
        name: "Maybelline Face Studio Strobing Stick Illuminating Highlighter",
        price: 650.00,
        priceFrom: 760.00,
        image: "/images/highlighter\\maybelline-face-studio-strobing-stick-illuminating-highlighter-100-light-iridescent-9g_1.jpg",
        shortDescription: "Creamy stick highlighter that delivers a radiant glow with light-reflecting pearls",
        description: "Maybelline Face Studio Strobing Stick creates a dimensional glow on all skin tones. This creamy highlighter stick glides on effortlessly to illuminate and enhance your features with light-reflecting pearls. The convenient stick format makes application quick and easy for a professional strobing effect.",
        benefits: [
          "Creamy stick formula for easy application",
          "Light-reflecting pearls for a dimensional glow",
          "Blendable texture that works on all skin tones",
          "Convenient packaging for on-the-go touch-ups",
          "Buildable intensity from subtle to dramatic"
        ],
        howToUse: "Apply directly to high points of the face such as cheekbones, brow bones, bridge of nose, and cupid's bow. Blend with fingertips or a makeup sponge for a seamless finish. Can be applied over foundation or on bare skin for a natural glow.",
        inStock: true
      },
      {
        id: "highlighter2",
        brand: "makeup revolution",
        name: "makeup revolution glow splendour highlighter lustre",
        price: 310.00,
        priceFrom: 620.00,
        image: "/images/highlighter\\makeup-revolution-glow-splendour-highlighter-lustre-13g_1.jpg",
        shortDescription: "Finely-milled powder highlighter for an intense luminous finish",
        description: "Makeup Revolution Glow Splendour Highlighter Lustre is a luxurious powder highlighter that delivers an intense luminous finish. The finely-milled formula blends seamlessly into the skin, creating a stunning glow that catches the light beautifully. Available in universally flattering shades suitable for all skin tones.",
        benefits: [
          "Ultra-fine powder for a smooth application",
          "Intense light-reflecting pigments",
          "Long-wearing formula that lasts all day",
          "Versatile shade that complements all skin tones",
          "Buildable from subtle sheen to intense glow"
        ],
        howToUse: "Apply with a fan brush or highlighting brush to the high points of the face. For a more intense highlight, dampen your brush slightly before application. Can be layered for a more dramatic effect.",
        inStock: true
      },
      {
        id: "highlighter3",
        brand: "makeup revolution",
        name: "makeup revolution bright light face glow illuminate",
        price: 530.00,
        priceFrom: 590.00,
        image: "/images/highlighter\\makeup-revolution-bright-light-face-glow-illuminate-medium-23ml_1.png",
        shortDescription: "Liquid illuminator that provides a natural, dewy glow",
        description: "Makeup Revolution Bright Light Face Glow Illuminate is a versatile liquid illuminator that gives skin a natural, dewy glow. Perfect for achieving that 'lit from within' look, this lightweight formula can be used alone, mixed with foundation, or as a targeted highlighter. The medium shade is ideal for most skin tones.",
        benefits: [
          "Lightweight liquid formula for a natural finish",
          "Versatile application methods for customized glow",
          "Hydrating ingredients that won't dry out skin",
          "Buildable intensity for day or night looks",
          "Non-greasy formula that sets without shimmer fallout"
        ],
        howToUse: "Apply directly to high points of the face for targeted highlighting, mix with foundation for an all-over glow, or use under foundation as an illuminating primer. Blend quickly with fingertips or a damp beauty sponge for best results.",
        inStock: true
      },
];

const eyeshadowProducts=[
    
        {
    id: "eyeshadow1",
    brand: "Bell Hypoallergenic",
    name: "Eyeshadow Palette 02",
    price: 1625.00,
    priceFrom: 1912.00,
    image: "/images/makeup1/eyeshadow/bell-hypoallergenic-eyeshadow-palette-02-17g_1.jpg",
    shortDescription: "Hypoallergenic eyeshadow palette for sensitive eyes",
    description: "Bell Hypoallergenic Eyeshadow Palette 02 features a collection of complementary shades in a 17g compact. Specially formulated for sensitive eyes and skin, this palette provides buildable color with minimal irritation.",
    benefits: ["Hypoallergenic formula", "Suitable for sensitive eyes", "Multiple complementary shades", "Buildable color payoff"],
    howToUse: "Apply with eyeshadow brush or applicator. Use lighter shades as base colors and darker shades to define the crease or outer corner of the eye.",
    inStock: true
    },
    {
    id: "eyeshadow2",
    brand: "Danessa Myricks Beauty",
    name: "Colorfix Foils Waterproof Liquid Pigment Eye Alien",
    price: 438.00,
    priceFrom: 584.00,
    image: "/images/makeup1/eyeshadow/danessa-myricks-beauty-colorfix-foils-waterproof-liquid-pigment-eye-alien-10ml_1.png",
    shortDescription: "Multifunctional waterproof metallic liquid pigment",
    description: "Danessa Myricks Beauty Colorfix Foils in shade Alien is a 10ml waterproof liquid pigment with an intense metallic finish. This versatile product can be used on eyes, lips, and face for bold, long-lasting color.",
    benefits: ["Waterproof formula", "Intense metallic finish", "Multi-use for eyes, lips, and face", "Long-wearing"],
    howToUse: "Apply a small amount with fingertip or synthetic brush. Work quickly as formula sets rapidly. Can be layered for more intensity.",
    inStock: true
    },
    {
    id: "eyeshadow3",
    brand: "Essence",
    name: "Blend Line Eyeshadow Stick 01 Copper Feels",
    price: 2616.00,
    priceFrom: 4025.00,
    image: "/images/makeup1/eyeshadow/essence-blend-line-eyeshadow-stick-01-copper-feels-1-8g_1.png",
    shortDescription: "Creamy copper eyeshadow stick for easy application",
    description: "Essence Blend Line Eyeshadow Stick in shade 01 Copper Feels is a 1.8g creamy eyeshadow in stick form. The copper shade delivers metallic shimmer with convenient, on-the-go application and easy blending.",
    benefits: ["Convenient stick format", "Creamy, blendable texture", "Metallic copper finish", "No brushes required"],
    howToUse: "Apply directly to eyelid and blend with fingertip or brush. Can be used as an all-over lid color or as an eyeliner.",
    inStock: true
    },
];

const eyelinerProducts=[
    {
        id: "eyeliner1",
        brand: "Bell",
        name: "Hypoallergenic Long Wear Eye Pencil 04 Purple",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/makeup1/eyeliner/bell-hypoallergenic-long-wear-eye-pencil-04-purple_2_1.jpg",
        shortDescription: "Hypoallergenic purple eye pencil for sensitive eyes",
        description: "The Bell Hypoallergenic Long Wear Eye Pencil in shade 04 Purple offers vibrant color with a gentle formula suitable for sensitive eyes. This long-lasting pencil provides smooth application and excellent color payoff.",
        benefits: ["Hypoallergenic formula", "Long-wearing color", "Smooth application", "Vibrant purple shade"],
        howToUse: "Apply along the lash line for definition. Can be smudged for a softer look before it sets.",
        inStock: true
        },
        {
        id: "eyeliner2",
        brand: "Beter",
        name: "2-in-1 Lash Serum Liner 01 Black Ink",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/makeup1/eyeliner/beter-2-in-1-lash-serum-liner-01-black-ink-1-7ml_1.jpg",
        shortDescription: "Dual-action liquid liner with lash-enhancing benefits",
        description: "The Beter 2-in-1 Lash Serum Liner combines a precise black liquid liner with lash-enhancing serum in one 1.7ml applicator. Defines eyes while nourishing lashes with every application.",
        benefits: ["Nourishes lashes", "Precise application", "Intense black color", "Dual-purpose product"],
        howToUse: "Apply along upper lash line in a single stroke. Use daily to see lash benefits over time.",
        inStock: true
        },
        {
        id: "eyeliner3",
        brand: "Catrice",
        name: "20h Ultra Precision Gel Eye Pencil Waterproof 090",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/makeup1/eyeliner/catrice-20h-ultra-precision-gel-eye-pencil-waterproof-090-0-08g_1.jpg",
        shortDescription: "Long-lasting waterproof gel eye pencil with ultra-precision",
        description: "The Catrice 20h Ultra Precision Gel Eye Pencil offers waterproof wear for up to 20 hours. This 0.08g formula delivers precise application with intense color payoff and exceptional staying power.",
        benefits: ["20-hour wear", "Waterproof formula", "Ultra-precise application", "Gel texture"],
        howToUse: "Draw along lash line for definition. Can be used on waterline for intense look.",
        inStock: true
        },
];


const lipsProducts=[
    {
        id: "lips1",
        brand: "Bellapierre Cosmetics",
        name: "Mineral Lipstick Catwalk",
        price: 1625.00,
        priceFrom: 1912.00,
        image: "/images/makeup1/lips/bellapierre-cosmetics-mineral-lipstick-catwalk-3-5g_1.jpg",
        shortDescription: "Mineral-based lipstick in a bold Catwalk shade",
        description: "Bellapierre Cosmetics Mineral Lipstick in Catwalk provides rich color with a mineral-based formula. This 3.5g lipstick delivers vibrant pigmentation with a smooth application.",
        benefits: ["Mineral-based formula", "Rich pigmentation", "Smooth application", "Long-lasting wear"],
        howToUse: "Apply directly to lips or use a lip brush for more precise application. Can be layered for more intense color.",
        inStock: true
        },
        {
        id: "lips2",
        brand: "Bell Hypoallergenic",
        name: "Melting Moisture Lipstick 001 Soft Cream",
        price: 438.00,
        priceFrom: 584.00,
        image: "/images/makeup1/lips/bell-hypoallergenic-melting-moisture-lipstick-001-soft-cream_1.png",
        shortDescription: "Hydrating hypoallergenic lipstick in a soft cream shade",
        description: "Bell Hypoallergenic Melting Moisture Lipstick in 001 Soft Cream provides hydration while delivering a beautiful cream finish. Perfect for sensitive skin types.",
        benefits: ["Hypoallergenic formula", "Moisturizing texture", "Gentle on sensitive skin", "Creamy finish"],
        howToUse: "Apply to clean, dry lips. Can be paired with a matching lip liner for a more defined look.",
        inStock: true
        },
        {
        id: "lips3",
        brand: "Clinique",
        name: "Almost Lipstick 06 Black Honey",
        price: 2616.00,
        priceFrom: 4025.00,
        image: "/images/makeup1/lips/clinique-almost-lipstick-06-black-honey-1-9g_1.png",
        shortDescription: "Cult-favorite sheer lipstick in versatile Black Honey shade",
        description: "Clinique Almost Lipstick in 06 Black Honey is a cult-favorite shade that adapts to your natural lip color. This 1.9g lipstick offers a sheer, buildable tint that flatters all skin tones.",
        benefits: ["Universal flattering shade", "Sheer, buildable color", "Moisturizing formula", "Balm-like texture"],
        howToUse: "Apply directly to lips. Can be built up for more intensity or blotted for a subtle stain effect.",
        inStock: true
        },
];

const nailpolishProducts=[
    {
        id: "nailpolish1",
        brand: "essence",
        name: "essence french manicure sheer beauty nail polish 01 peach",
        price: 160.00,
        priceFrom: 200.00,
        image: "/images/nailpolish\\essence-french-manicure-sheer-beauty-nail-polish-01-peach-please-8ml_1.jpg",
        shortDescription: "Delicate peach-tinted sheer nail polish for natural-looking French manicures",
        description: "Essence French Manicure Sheer Beauty Nail Polish in 01 Peach Please offers a subtle wash of peachy color for a fresh, natural-looking finish. Perfect for creating classic French manicures or wearing alone for a barely-there tint. The sheer formula enhances your natural nail color while providing a glossy finish.",
        benefits: [
          "Sheer peachy tint for a natural, healthy nail appearance",
          "Quick-drying formula saves time during application",
          "Specially designed for French manicure techniques",
          "Streak-free application with the precision brush",
          "Budget-friendly alternative to salon French manicures"
        ],
        howToUse: "Apply a base coat first. For a classic French manicure, paint the entire nail with this sheer peach shade, then add white tips using a French manicure pen or stickers as guides. Finish with a top coat for longer wear. For a natural look, apply 1-2 coats directly to clean nails.",
        inStock: true
      },
      {
        id: "nailpolish2",
        brand: "essie",
        name: "essie enamel nail polish 18 pink diamond",
        price: 175.00,
        priceFrom: 210.00,
        image: "/images/nailpolish\\essie-enamel-nail-polish-18-pink-diamond-13-5ml_1.jpg",
        shortDescription: "Iconic salon-quality pink polish with subtle diamond shimmer",
        description: "Essie Enamel Nail Polish in 18 Pink Diamond features a sophisticated pink hue with delicate diamond-like shimmer. This salon-quality formula delivers flawless coverage, impressive chip resistance, and a glossy finish. The beloved essie brush ensures smooth, streak-free application with every use.",
        benefits: [
          "Salon-quality formula with professional-grade pigmentation",
          "DBP, toluene, and formaldehyde free for safer application",
          "Award-winning brush design for precise application",
          "Long-lasting wear with chip-resistant technology",
          "Signature glossy finish without requiring a top coat"
        ],
        howToUse: "For best results, apply a base coat first. Follow with two thin coats of Pink Diamond, allowing each layer to dry completely. Finish with essie top coat for extended wear and enhanced shine. Remove with acetone-based nail polish remover.",
        inStock: true
      },
      {
        id: "nailpolish3",
        brand: "flormar",
        name: "flormar nail enamel 77 light-pink",
        price: 165.00,
        priceFrom: 190.00,
        image: "/images/nailpolish\\flormar-nail-enamel-77-light-pink-11ml_2_1.jpg",
        shortDescription: "Classic light pink nail enamel with high-gloss finish",
        description: "Flormar Nail Enamel in shade 77 Light-Pink delivers a delicate yet vibrant pink hue that flatters all skin tones. This professional-quality formula provides excellent coverage and a high-gloss finish that lasts for days. The advanced formula contains strengthening ingredients to help protect nails while providing beautiful color.",
        benefits: [
          "High-pigment formula for full coverage in just two coats",
          "Quick-drying technology for hassle-free application",
          "Enriched with strengthening ingredients to protect nails",
          "High-gloss finish that resists dulling for days",
          "Wide brush design for smooth, even application"
        ],
        howToUse: "Apply a base coat to protect nails and enhance wear time. Apply two thin coats of Light-Pink nail enamel, allowing the first coat to dry completely before applying the second. Finish with a top coat to seal in color and add extra shine. For quick touch-ups, apply a thin coat to the free edge of the nail every 2-3 days.",
        inStock: true
      },
];
// Initialize the page on load
document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'foundation';

    // Update the header text
    document.querySelector('.section-title').textContent = capitalize(category);

    // Find the right product list
    let productsToShow = [];

    switch (category) {
        case 'showergel':
            productsToShow = showergelProducts;
            break;
        case 'scrubs':
            productsToShow = scrubsProducts;
            break;
        case 'bodylotion':
            productsToShow = bodylotionProducts;
            break;
        case 'deodorant':
            productsToShow = deodorantProducts;
            break;
        case 'bodyoil':
            productsToShow = bodyoilProducts;
            break;
        case 'bodyhair':
            productsToShow = bodyhairProducts;
            break;
        case 'foundation':
            productsToShow = foundationProducts;
            break;
        case 'concealer':
            productsToShow = concealerProducts;
            break;
        case 'blusher':
            productsToShow = blusherProducts;
            break;
        case 'mascara':
            productsToShow = mascaraProducts;
            break;
        case 'primer':
            productsToShow = primerProducts;
            break;
        case 'highlighter':
            productsToShow = highlighterProducts;
            break;
        case 'eyeshadow':
            productsToShow = eyeshadowProducts;
            break;
        case 'eyeliner':
            productsToShow = eyelinerProducts;
            break;
        case 'lips':
            productsToShow = lipsProducts;
            break;
        case 'nailpolish':
            productsToShow = nailpolishProducts;
            break;
        default:
            productsToShow = [];
            break;
    }

    displayProducts('category-products', productsToShow);
});

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}



// Display products in a row-based grid layout
function displayProducts(containerId, products) {
    const container = document.getElementById(containerId);
    
    // Create product grid
    const productGrid = document.createElement('div');
    productGrid.className = 'product-grid';
    productGrid.style.cssText = 'display: flex; flex-wrap: wrap; justify-content: space-evenly; gap: 20px;';
    
    // Add all products to the grid
    products.forEach(product => {
        const card = createProductCard(product);
        // Set card width and margin
        card.style.cssText = 'width: 250px; margin-bottom: 20px;';
        productGrid.appendChild(card);
    });
    
    // Add the grid to the container
    container.innerHTML = '';
    container.appendChild(productGrid);
}

// Function to create a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card-seemore';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-card-content">
            <h3>${product.name}</h3>
            <div class="price-info">
                ${product.priceFrom ? `<span class="price-from">EGP ${product.priceFrom}</span>` : ''}
                <span class="price-current">EGP ${product.price}</span>
            </div>
            <div class="product-actions">
                <button class="add_button" data-id="${product.id}">Add to Cart</button>
                <button class="wishlist-btn" data-id="${product.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    // Add event listener to add to cart button
    const addButton = card.querySelector('.add_button');
    addButton.addEventListener('click', function() {
        const productId = this.getAttribute('data-id');
        addToCart(productId);
    });
    
    return card;
}

// Function to toggle wishlist
function toggleWishlist(button) {
    button.classList.toggle('active');
    if (button.classList.contains('active')) {
        button.querySelector('svg').style.fill = '#e91e63';
        showToast('Added to wishlist');
    } else {
        button.querySelector('svg').style.fill = 'none';
        showToast('Removed from wishlist');
    }
}

// Function to add to cart
function addToCart(productId) {
    showToast('Added to cart');
    // Hide overlay if it is visible
    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.remove('active');
    // Here you would typically implement cart functionality
    console.log(`Product ${productId} added to cart`);
}

// Function to show toast notification
function showToast(message) {
    // Check if toast element exists, create if not
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = 'position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); background-color: #333; color: white; padding: 12px 24px; border-radius: 4px; opacity: 0; transition: opacity 0.3s; z-index: 1000;';
        document.body.appendChild(toast);
    }
    
    toast.textContent = message;
    toast.classList.add('show');
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

// Function to add new products and refresh the display
function addNewProduct(productData) {
    // Add the new product to the array
    foundationProducts.push(productData);
    
    // Refresh the display
    displayProducts('foundation-products', foundationProducts);
    
    // Show confirmation
    showToast('New product added successfully');
}