
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const projects = [
    {
        id: "syndiki",
        title: "SyndiKi",
        description: "Co-ownership Management Software in Morocco. An all-in-one solution to manage your co-ownership: transparent, simple, and powerful.",
        description_fr: "Logiciel de Gestion de Syndic de Copropriété au Maroc. Une solution tout-en-un pour gérer votre copropriété : transparent, simple et puissant.",
        description_ar: "برنامج إدارة نقابات الملاك في المغرب. حل شامل لإدارة ملكيتك المشتركة: شفاف، بسيط، وقوي.",
        tags: JSON.stringify(["SaaS", "Real Estate", "Management"]),
        price: 0,
        link: "https://syndiki.online",
        image: "/projects/syndiki.png",
        galleryUrls: "[]"
    },
    {
        id: "syndiki-pro",
        title: "SyndiKi Pro",
        description: "Elevating Property Management. Total control over your properties, residents, and finances for professional managers.",
        description_fr: "Élever la Gestion Immobilière. Contrôle total sur vos propriétés, résidents et finances pour les gestionnaires professionnels.",
        description_ar: "ارتقِ بإدارة العقارات. تحكم كامل في ممتلكاتك، السكان، والشؤون المالية للمديرين المحترفين.",
        tags: JSON.stringify(["SaaS", "B2B", "Multi-tenant"]),
        price: 0,
        link: "https://pro.syndiki.online",
        image: "/projects/syndiki-pro.png",
        galleryUrls: "[]"
    },
    {
        id: "herbs-myah",
        title: "Herbs Myah",
        description: "Pure nature, sustainable health. E-commerce platform for natural herbs, essential oils, and organic honey products.",
        description_fr: "Nature pure, santé durable. Plateforme e-commerce pour herbes naturelles, huiles essentielles et miel biologique.",
        description_ar: "طبيعة نقية، صحة مستدامة. منصة تجارة إلكترونية للأعشاب الطبيعية، الزيوت الأساسية، ومنتجات العسل العضوي.",
        tags: JSON.stringify(["E-commerce", "Natural Products", "Arabic"]),
        price: 0,
        link: "https://herbsmyah.com",
        image: "/projects/herbs-myah.png",
        galleryUrls: "[]"
    },
    {
        id: "hassri-press",
        title: "Hassri Press",
        description: "Digital News Platform delivering the latest updates and verified information.",
        description_fr: "Plateforme d'actualités numériques fournissant les dernières mises à jour et informations vérifiées.",
        description_ar: "منصة أخبار رقمية تقدم أحدث التحديثات والمعلومات الموثقة.",
        tags: JSON.stringify(["Media", "News", "Content"]),
        price: 0,
        link: "https://hassripress.com",
        image: "/projects/hassri-press.png",
        galleryUrls: "[]"
    },
    {
        id: "dreamania-travel",
        title: "Dreamania Travel",
        description: "Discover Your Next Adventure. Unforgettable travel experiences across the globe with personalized packages.",
        description_fr: "Découvrez votre prochaine aventure. Des expériences de voyage inoubliables à travers le monde avec des forfaits personnalisés.",
        description_ar: "اكتشف مغامرتك القادمة. تجارب سفر لا تُنسى حول العالم مع باقات مخصصة.",
        tags: JSON.stringify(["Travel", "Booking", "Agency"]),
        price: 0,
        link: "https://dreamaniatravel.xyz",
        image: "/projects/dreamania-travel.png",
        galleryUrls: "[]"
    },
    {
        id: "visa-dreamania",
        title: "Visa Services",
        description: "Professional visa processing services for global destinations.",
        description_fr: "Services professionnels de traitement de visas pour des destinations mondiales.",
        description_ar: "خدمات استخراج التأشيرات باحترافية للوجهات العالمية.",
        tags: JSON.stringify(["Services", "Visa", "Consulting"]),
        price: 0,
        link: "https://visa.dreamaniatravel.xyz",
        image: "/projects/visa-dreamania.png",
        galleryUrls: "[]"
    },
    {
        id: "immolibre",
        title: "ImmoLibre",
        description: "A real estate marketplace connecting buyers and sellers directly. Features property listings, search filters, and direct contact options.",
        description_fr: "Une place de marché immobilier connectant acheteurs et vendeurs directement. Comprend des annonces, filtres de recherche et contact direct.",
        description_ar: "سوق عقاري يربط بين البائعين والمشترين مباشرة. يتميز بقوائم العقارات، فلاتر البحث، وخيارات الاتصال المباشر.",
        tags: JSON.stringify(["React", "Real Estate", "Marketplace"]),
        price: 600,
        link: "https://immolibre.agency",
        image: "/projects/immolibre.png",
        galleryUrls: "[]"
    },
];

async function main() {
    console.log('Start seeding ...');

    // Create a default user if not exists
    const user = await prisma.user.upsert({
        where: { email: 'admin@dreamania.code' },
        update: {},
        create: {
            email: 'admin@dreamania.code',
            name: 'Admin',
            image: 'https://github.com/shadcn.png',
        },
    });

    console.log(`Created/Found user with id: ${user.id}`);

    for (const p of projects) {
        const project = await prisma.project.upsert({
            where: { id: p.id },
            update: {
                ...p,
                userId: user.id
            },
            create: {
                ...p,
                userId: user.id
            },
        });
        console.log(`Created project with id: ${project.id}`);
    }
    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
