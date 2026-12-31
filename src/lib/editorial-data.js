// Creative editorial data for the Marquee dishes, Food Categories,
// Our Story articles, and Event Gallery detail pages.

export const DISH_DETAILS = [
    {
        id: "chicken-biryani",
        name: "Chicken Biryani",
        category: "RICE & BIRYANI",
        price: 220,
        prepTime: "45 mins",
        spiceLevel: "Medium Aromatic",
        serving: "Single generous plate (380g)",
        image:
            "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "A serving of aromatic chicken biryani",
        tagline: "Long-grain basmati layered with saffron, herbs & slow-cooked spiced chicken.",
        story: "Inspired by classic celebratory kitchens, our Chicken Biryani is sealed and steamed gently so every grain absorbs cardamom, caramelized onion, and warm saffron broth. It arrives fragrant, fluffy, and deeply comforting—equally suited for a quick solo craving or a grand wedding spread.",
        ingredients: [
            "Aged Basmati Rice",
            "Marinated Chicken",
            "Golden Fried Onions",
            "Saffron & Milk Infusion",
            "Whole Garam Masala",
            "Fresh Mint & Coriander",
            "Pure Desi Ghee",
            "Greek Yogurt Marinade",
        ],
        highlights: [
            { label: "Best Paired With", value: "Borhani, Cucumber Raita & Crispy Salad" },
            { label: "Ideal Occasion", value: "Weddings, Family Dinners & Office Lunches" },
            { label: "Kitchen Style", value: "Slow Dum-Cooked in Small Batches" },
        ],
        tags: ["Signature", "Halal", "Crowd Favourite"],
    },
    {
        id: "fresh-food-platter",
        name: "Fresh Food Platter",
        category: "FRESH & LIGHT",
        price: 350,
        prepTime: "25 mins",
        spiceLevel: "Mild & Zesty",
        serving: "Curated tasting platter (420g)",
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "A colourful platter of freshly prepared food",
        tagline: "A vibrant, balanced medley of seasonal bowls, roasted bites & house dips.",
        story: "Crafted for guests who love variety without heaviness, our Fresh Food Platter brings together crisp textures, warm savory elements, and bright citrus dressings. It's a colourful centerpiece that photographs beautifully and keeps energy high during daytime events and corporate workshops.",
        ingredients: [
            "Roasted Seasonal Vegetables",
            "Herbed Grain Base",
            "Warm Savoury Broth Cup",
            "Citrus Vinaigrette",
            "Toasted Seeds & Nuts",
            "Fresh Garden Greens",
            "Charred Corn & Peppers",
            "House Garlic Herb Dip",
        ],
        highlights: [
            { label: "Best Paired With", value: "Mint Lemonade & Iced Hibiscus Tea" },
            { label: "Ideal Occasion", value: "Corporate Summits, Brunches & Daytime Events" },
            { label: "Kitchen Style", value: "Assembled Fresh Before Dispatch" },
        ],
        tags: ["Colourful", "Balanced", "Fresh Daily"],
    },
    {
        id: "grilled-chicken",
        name: "Grilled Chicken",
        category: "CHEF'S SPECIAL",
        price: 280,
        prepTime: "30 mins",
        spiceLevel: "Smoky Peppery",
        serving: "Flame-grilled portion with sides (340g)",
        image:
            "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Grilled chicken served with fresh sides",
        tagline: "Char-kissed boneless chicken glazed with herbs, garlic butter & cracked pepper.",
        story: "Marinated overnight in crushed garlic, lemon zest, smoked paprika, and warm kitchen spices, every cut hits a blazing grill for tender juiciness inside and crisp smoky edges outside. Served alongside vibrant roasted greens and tangy herb sauce.",
        ingredients: [
            "Overnight-Marinated Chicken",
            "Smoked Paprika & Black Pepper",
            "Fresh Rosemary & Thyme",
            "Roasted Garlic Butter",
            "Charred Lemon Wedges",
            "Crispy Herb Potatoes",
            "Seasonal Grilled Veggies",
            "Signature Dipping Sauce",
        ],
        highlights: [
            { label: "Best Paired With", value: "Garlic Naan, Garden Salad & Spicy Dip" },
            { label: "Ideal Occasion", value: "Outdoor Parties, BBQs & Evening Gatherings" },
            { label: "Kitchen Style", value: "Open-Flame Sear & Rested to Seal Juices" },
        ],
        tags: ["High Protein", "Smoky", "Chef's Pick"],
    },
    {
        id: "garden-salad",
        name: "Garden Salad",
        category: "FRESH & LIGHT",
        price: 180,
        prepTime: "15 mins",
        spiceLevel: "None — Bright & Crisp",
        serving: "Generous crisp bowl (280g)",
        image:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Fresh garden salad with colourful vegetables",
        tagline: "Crisp hand-tossed greens, sweet cherry tomatoes, avocado & zesty lemon dressing.",
        story: "Our Garden Salad proves simple ingredients shine brightest when treated with care. Crisp leafy greens, crunchy cucumbers, ruby tomatoes, sweet corn, and creamy avocado are tossed right before serving with cold-pressed olive oil and fresh lemon.",
        ingredients: [
            "Baby Spinach & Mixed Greens",
            "Sweet Cherry Tomatoes",
            "Crisp English Cucumber",
            "Sliced Ripe Avocado",
            "Roasted Sweet Corn",
            "Pickled Red Onion",
            "Toasted Sesame & Pumpkin Seeds",
            "Lemon Olive Oil Dressing",
        ],
        highlights: [
            { label: "Best Paired With", value: "Grilled Chicken, Creamy Pasta & Soups" },
            { label: "Ideal Occasion", value: "Wellness Lunches, Buffets & Lighter Menus" },
            { label: "Kitchen Style", value: "Chilled Produce Washed & Cut Hourly" },
        ],
        tags: ["Vegetarian", "Light", "Gluten-Free"],
    },
    {
        id: "pasta-special",
        name: "Creamy Pasta",
        category: "PASTA & MORE",
        price: 250,
        prepTime: "20 mins",
        spiceLevel: "Mild Garlic Herb",
        serving: "Hearty warm bowl (360g)",
        image:
            "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Creamy pasta served with fresh herbs",
        tagline: "Al dente ribbons tossed in velvety roasted garlic sauce, basil & aged cheese.",
        story: "Comfort food dressed up for a celebration. We cook pasta just to the bite, then fold it slowly into a silky garlic-and-herb cream sauce brightened with black pepper, grated cheese, and fresh basil leaves torn at the last second.",
        ingredients: [
            "Artisan Wheat Pasta",
            "Velvet Herb Cream Sauce",
            "Slow-Roasted Garlic",
            "Aged Hard Cheese",
            "Fresh Sweet Basil",
            "Cracked Black Pepper",
            "Extra-Virgin Olive Oil",
            "Optional Sautéed Mushrooms",
        ],
        highlights: [
            { label: "Best Paired With", value: "Toasted Garlic Bread & Garden Salad" },
            { label: "Ideal Occasion", value: "Birthdays, Youth Events & Casual Feasts" },
            { label: "Kitchen Style", value: "Cooked to Order for Peak Creaminess" },
        ],
        tags: ["Comfort", "Rich & Creamy", "Guest Favourite"],
    },
];

export const CATEGORY_DETAILS = [
    {
        id: "rice",
        number: "01",
        name: "Rice & Biryani",
        subtitle: "Aromatic rice dishes made for every occasion.",
        heroImage:
            "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=1400&q=85",
        packageFilter: "Wedding",
        accent: "#df513e",
        intro: "At the heart of every grand South Asian gathering sits a steaming vessel of fragrant rice. We source aged long-grain basmati, toast whole spices fresh each morning, and seal our pots slowly so the aroma welcomes your guests before the lid is even lifted.",
        signatureItems: [
            {
                name: "Royal Chicken Dum Biryani",
                note: "Saffron-layered basmati with tender marinated chicken & crispy fried onions.",
            },
            {
                name: "Mutton Kacchi Heritage",
                note: "Slow-steamed festive rice with melt-in-the-mouth spiced mutton and golden potatoes.",
            },
            {
                name: "Hyderabadi Vegetable Pulao",
                note: "Fragrant seasonal vegetables, cashews, and caramelized shallots in herb ghee.",
            },
            {
                name: "Smoked Jeera & Saffron Rice",
                note: "Light, fluffy accompaniment crafted to pair seamlessly with rich curries and grills.",
            },
        ],
        eventMatches: ["Weddings & Receptions", "Eid & Family Feasts", "Corporate Luncheons", "Milestone Anniversaries"],
        quote: "When the aroma of saffron and cardamom fills the hall, everyone knows the celebration has truly begun.",
    },
    {
        id: "grill",
        number: "02",
        name: "Grill & BBQ",
        subtitle: "Smoky flavours, freshly grilled.",
        heroImage:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
        packageFilter: "Party",
        accent: "#b45309",
        intro: "Nothing brings people closer than the sizzle of open-flame grilling. Our chefs craft bold spice rubs, bright citrus glazes, and char-grilled sides that deliver unforgettable smokiness straight from the live station to your plate.",
        signatureItems: [
            {
                name: "Char-Grilled Herb Chicken",
                note: "Juicy boneless cuts marinated overnight with garlic, paprika, and fresh thyme.",
            },
            {
                name: "Smoky Beef Seekh Skewers",
                note: "Hand-spiced minced skewers seared over glowing embers with mint chutney.",
            },
            {
                name: "Honey-Pepper Glazed Wings",
                note: "Sticky, smoky, and lightly crisp bites built for sharing at lively gatherings.",
            },
            {
                name: "Flame-Roasted Veg Platter",
                note: "Peppers, zucchini, mushrooms, and sweet corn kissed with herb olive oil.",
            },
        ],
        eventMatches: ["Rooftop Parties", "Outdoor Evening Events", "Birthday Bashes", "Team Retreats"],
        quote: "Live fire, patient marinades, and generous platters turn any evening into a feast worth lingering over.",
    },
    {
        id: "salad",
        number: "03",
        name: "Fresh & Healthy",
        subtitle: "Fresh ingredients, vibrant plates.",
        heroImage:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=85",
        packageFilter: "Corporate",
        accent: "#486b50",
        intro: "Fresh food should feel alive with colour, crunch, and clarity. Every morning our prep team washes, slices, and chills peak-season produce to build crisp salads, grain bowls, and vibrant grazing platters balanced with house-made dressings.",
        signatureItems: [
            {
                name: "Agaricas Garden Bowl",
                note: "Mixed baby greens, cherry tomatoes, cucumber ribbons, avocado & lemon oil.",
            },
            {
                name: "Harvest Grain & Chickpea Salad",
                note: "Protein-rich roasted chickpeas, fresh herbs, and bright citrus tahini drizzle.",
            },
            {
                name: "Chilled Fruit & Mint Medley",
                note: "Refreshing seasonal fruits finished with lime zest and fresh garden mint.",
            },
            {
                name: "Crisp Mediterranean Slaw",
                note: "Vibrant crunchy cabbage, carrots, herbs, and tangy light yogurt dressing.",
            },
        ],
        eventMatches: ["Corporate Conferences", "Daytime Seminars", "Wellness Brunches", "Light Buffet Add-ons"],
        quote: "Good food doesn't have to feel heavy—fresh crunch and bright citrus leave every guest feeling refreshed.",
    },
    {
        id: "dessert",
        number: "04",
        name: "Desserts",
        subtitle: "A sweet ending to every gathering.",
        heroImage:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=85",
        packageFilter: "Birthday",
        accent: "#c64030",
        intro: "The final bite is the memory guests carry home. Our pastry and dessert table pairs timeless local sweets with silky modern cups—layered gently with real cream, seasonal berries, roasted nuts, and delicate floral notes.",
        signatureItems: [
            {
                name: "Berry Cream Parfait Cups",
                note: "Velvety whipped cream layered with berry compote and delicate sponge crumb.",
            },
            {
                name: "Classic Saffron Firni",
                note: "Slow-simmered chilled rice custard perfumed with rosewater, cardamom & pistachios.",
            },
            {
                name: "Dark Chocolate Fudge Bites",
                note: "Rich cocoa squares balanced with a hint of sea salt and roasted crunch.",
            },
            {
                name: "Caramelized Shahi Tukda",
                note: "Golden crisp bread steeped in cardamom syrup, topped with reduced cream & nuts.",
            },
        ],
        eventMatches: ["Birthday Celebrations", "Wedding Dessert Bars", "Baby Showers", "Festive Reunions"],
        quote: "Every memorable meal deserves a quiet, joyful pause over something wonderfully sweet.",
    },
];

export const STORY_DETAILS = [
    {
        slug: "agaricas-birth",
        category: "OUR BEGINNING",
        title: "A Kitchen Built on Passion",
        subtitle: "How a handful of family recipes and one stubborn belief in freshness sparked Agaricas.",
        image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90",
        readTime: "4 min read",
        year: "The Spark",
        lead: "Before Agaricas was a full-scale cloud kitchen and catering platform, it was a small table crowded with handwritten notebooks, toasted whole spices, and friends refusing to leave until the pot was empty.",
        paragraphs: [
            "We named the kitchen after Agaricus—the humble mushroom known for thriving with patient care, clean soil, and quiet consistency. To us, hospitality works the exact same way: when ingredients are respected and teams are cared for, great food grows naturally.",
            "Our first events were intimate—family dinners, study group farewells, and neighborhood celebrations. We didn't have flashy banners or massive trucks, just honest cooking, spotless hygiene, and an obsession with delivering hot food right on time.",
            "Word spread quickly not because we promised the biggest discounts, but because guests noticed the warmth in every box and the calm reliability on event day. That early promise still guides every single order we prepare today.",
        ],
        quote: "Start small, cook honestly, treat every guest table like your own family table—and growth will follow.",
        highlights: [
            { value: "100%", label: "Freshly Prepared" },
            { value: "0", label: "Shortcuts Taken" },
            { value: "1 Mission", label: "Joy on Every Plate" },
        ],
    },
    {
        slug: "our-journey",
        category: "OUR JOURNEY",
        title: "A Journey of Growth",
        subtitle: "Scaling from weekend pots to seamless city-wide event catering without losing our soul.",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=90",
        readTime: "5 min read",
        year: "Growing Together",
        lead: "Growing a kitchen is easy if you're willing to compromise. Growing while keeping every grain fragrant, every dish crisp, and every promise transparent—that became our real adventure.",
        paragraphs: [
            "As requests grew from 20-person lunches to 500-guest weddings and corporate summits, we realized great food needed great systems behind it. Hosts were tired of endless phone calls, shifting prices, and confusing schedules.",
            "So we built dedicated planning workflows: fixed per-person packages, crystal-clear included menus, live booking progress tracking, and a Pay After Service Completion promise that puts customer trust first.",
            "Today, Agaricas brings culinary craft and modern technology together—helping hosts breathe easy while our kitchen team focuses on what it loves most: making people feel genuinely celebrated.",
        ],
        quote: "Growth isn't just more plates served—it's keeping the same care in plate number ten thousand as in plate number one.",
        highlights: [
            { value: "50+", label: "Menu Specialties" },
            { value: "5-Step", label: "Live Order Tracking" },
            { value: "Fixed", label: "Transparent Pricing" },
        ],
    },
    {
        slug: "food-for-humanity",
        category: "SOCIAL IMPACT",
        title: "Food for Humanity",
        subtitle: "Because a kitchen that nourishes only paying guests is only doing half its job.",
        image:
            "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=90",
        readTime: "4 min read",
        year: "Giving Back",
        lead: "Every event produces moments of abundance. From our earliest days, we committed to ensuring that dignity, warmth, and nourishment extend beyond the banquet hall.",
        paragraphs: [
            "Through our Food for Humanity initiative, surplus safe, untouched food from partner events and dedicated community cooking drives are carefully packed and shared with shelters, daily-wage workers, and families facing hardship.",
            "We treat community meal boxes with the exact same respect as event catering—fresh packaging, balanced nutrition, and zero compromise on cleanliness or taste.",
            "Whenever you host a gathering with Agaricas, you help power a kitchen that believes sharing a good meal is one of the simplest, strongest acts of kindness we have.",
        ],
        quote: "No table is truly full while a neighbor nearby goes to sleep hungry.",
        highlights: [
            { value: "Zero", label: "Wasteful Mindset" },
            { value: "100%", label: "Dignified Packaging" },
            { value: "Community", label: "First Always" },
        ],
    },
    {
        slug: "young-students",
        category: "YOUTH EMPOWERMENT",
        title: "Creating Opportunities for Young People",
        subtitle: "Flexible roles, real mentorship, and practical hospitality skills for aspiring students.",
        image:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=90",
        secondaryImage:
            "https://images.unsplash.com/photo-1771574207826-02f0d845e3a7?auto=format&fit=crop&fm=jpg&q=85&w=1400",
        readTime: "5 min read",
        year: "Next Generation",
        lead: "Behind every smooth event is a team of sharp, energetic young people learning logistics, culinary discipline, food safety, and customer care in real time.",
        paragraphs: [
            "Students often struggle to find safe, respectful, flexible work that actually fits around classes and exams. At Agaricas, we design event shifts and kitchen support roles with education as the top priority.",
            "From plating presentation and guest hospitality to digital order coordination, young team members gain real confidence, teamwork habits, and financial independence.",
            "We're proud to see former student helpers grow into event coordinators, kitchen leads, and entrepreneurs who carry forward the spirit of thoughtful service.",
        ],
        quote: "When you invest in young people's potential, you build more than a stronger kitchen—you build a stronger community.",
        highlights: [
            { value: "Flexible", label: "Class-Friendly Shifts" },
            { value: "Hands-On", label: "Real-World Skills" },
            { value: "Respectful", label: "Team Culture" },
        ],
    },
];

export const GALLERY_DETAILS = [
    {
        id: "beautifully-set-tables",
        title: "Beautifully Set Tables",
        category: "EVENT EXPERIENCE",
        image:
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=90",
        location: "Grand Banquet Hall, Dhaka",
        guestScale: "250–400 Guests",
        style: "Warm Candlelit Classic",
        description: "Before the first guest walks through the doors, the room should feel like an invitation. Soft warm lighting, crisp linens, balanced glassware, and thoughtful table flow come together so dining feels calm, intimate, and effortless even at full capacity.",
        highlights: [
            "Coordinated linen, tableware & centerpiece harmony",
            "Smooth aisle spacing for effortless guest & server movement",
            "Synchronized warm lighting tuned for evening photography",
            "Dedicated floor captain overseeing every table section",
        ],
        suggestedPackage: "Wedding",
    },
    {
        id: "a-feast-to-remember",
        title: "A Feast to Remember",
        category: "FOOD PRESENTATION",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=90",
        location: "Private Reception & Corporate Gala",
        guestScale: "120–300 Guests",
        style: "Abundant Curated Buffet",
        description: "Guests eat with their eyes first. Our presentation lines balance height, colour, and crisp labeling so every tray looks freshly styled from the opening minute to the final serving.",
        highlights: [
            "Continuous live replenishment to keep every chafing dish vibrant",
            "Balanced progression from crisp starters to mains and desserts",
            "Clear allergen & dish name cards for effortless browsing",
            "Precision temperature control keeping hot dishes piping hot",
        ],
        suggestedPackage: "Corporate",
    },
    {
        id: "fresh-from-the-kitchen",
        title: "Fresh from the Kitchen",
        category: "OUR KITCHEN",
        image:
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=90",
        location: "Agaricas Central Cloud Kitchen",
        guestScale: "Small Batch Precision",
        style: "Spotless Hygiene & Craft",
        description: "Quiet discipline happens long before a plate hits the table. Organized prep stations, sparkling surfaces, fresh spice blends, and timed cooking runs ensure consistency across every single booking.",
        highlights: [
            "Strict hygiene & temperature checks at every prep stage",
            "Fresh morning produce sourcing with zero overnight shortcuts",
            "Dedicated vegetarian and savory prep zones",
            "Chef-led final tasting before any event dispatch",
        ],
        suggestedPackage: "Family",
    },
    {
        id: "made-for-every-gathering",
        title: "Made for Every Gathering",
        category: "CATERING MOMENTS",
        image:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=90",
        location: "Intimate Dining & Celebrations",
        guestScale: "40–150 Guests",
        style: "Modern Plated Elegance",
        description: "Whether it's an anniversary dinner, team milestone, or welcoming close family back together, our kitchen scales effortlessly to deliver restaurant-grade plating wherever your celebration unfolds.",
        highlights: [
            "Flexible setups suited for homes, rooftops, and event halls",
            "Thoughtful pacing between starters, main courses & dessert",
            "Attentive, polite serving staff trained in warm hospitality",
            "Clean, stress-free wrap-up when the evening winds down",
        ],
        suggestedPackage: "Party",
    },
    {
        id: "the-art-of-good-food",
        title: "The Art of Good Food",
        category: "FOOD & DETAILS",
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90",
        location: "Seasonal Tasting Showcase",
        guestScale: "Curated Event Menus",
        style: "Vibrant & Colourful Bowls",
        description: "Every garnish has a purpose—a pinch of toasted seeds for crunch, a squeeze of citrus for brightness, a scatter of fresh herbs for aroma. Small details elevate familiar flavours into moments guests talk about long after dessert.",
        highlights: [
            "Thoughtful texture pairing: crisp, creamy, tender & bright",
            "House-made sauces, glazes, and herb infusions",
            "Seasonal ingredients chosen at peak flavour and colour",
            "Clean editorial plating built for modern celebrations",
        ],
        suggestedPackage: "Birthday",
    },
];

export function getDishById(id) {
    return DISH_DETAILS.find((item) => item.id === id) || null;
}

export function getCategoryById(id) {
    return CATEGORY_DETAILS.find((item) => item.id === id) || null;
}

export function getStoryBySlug(slug) {
    return STORY_DETAILS.find((item) => item.slug === slug) || null;
}

export function getGalleryById(id) {
    return GALLERY_DETAILS.find((item) => item.id === id) || null;
}
