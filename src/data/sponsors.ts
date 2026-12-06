// Sponsors of UbuCon × PyCon Cameroon 2026, as listed in the joint event report
// (https://cm.pycon.org/report) and on https://2026.ubuntu-cm.org.
import canonicalLogo from "@/assets/sponsors/ubuntu.png";
import canonicalLogoWhite from "@/assets/sponsors/ubuntu_white.png";
import awsLogoWhite from "@/assets/sponsors/aws_white.svg";
import valkeyLogoWhiteBg from "@/assets/sponsors/valkey_white_bg.png";
import jetbrainsLogoWhiteBg from "@/assets/sponsors/jetbrains_white_bg.webp";
import awsLogo from "@/assets/sponsors/aws.svg";
import apifyLogo from "@/assets/sponsors/apify.svg";
import valkeyLogo from "@/assets/sponsors/valkey.svg";
import suprapayLogo from "@/assets/sponsors/suprapay.webp";
import trustConsultingLogo from "@/assets/sponsors/trust-consulting.jpg";
import blackPythonDevsLogo from "@/assets/sponsors/black-python-devs.webp";
import chaossLogo from "@/assets/sponsors/chaoss.webp";
import dsfLogo from "@/assets/sponsors/django-software-foundation.webp";
import jetbrainsLogo from "@/assets/sponsors/jetbrains.webp";
import defnaLogo from "@/assets/sponsors/defna.png";
import pythonCameroonLogo from "@/assets/sponsors/python-cameroon.webp";
import pythonAnywhereLogo from "@/assets/sponsors/pythonanywhere.svg";

export type Sponsor = {
    name: string;
    // No logo: the name is shown as a text card.
    logoUrl?: string;
    // Show the logo on a white card in the dark theme (dark parts would vanish).
    logoOnLight?: boolean;
    // Logo to use on a dark background, when the default one does not show well.
    logoDarkTheme?: string;
    url: string;
    level: { en: string; fr: string };
    description: { en: string; fr: string };
};

const diamond = { en: "Diamond sponsor", fr: "Sponsor Diamant" };
const dinner = { en: "Speaker dinner sponsor", fr: "Sponsor du dîner des intervenants" };
const bronze = { en: "Bronze sponsor", fr: "Sponsor Bronze" };
const communityLevel = { en: "Community sponsor", fr: "Sponsor communautaire" };
const hosting = { en: "Hosting sponsor", fr: "Sponsor hébergement" };
const partner = { en: "Partner", fr: "Partenaire" };

// Sponsor levels in display order, with their heading and the logo column
// width on large / medium / small screens (as on the UbuCon Cameroon site).
export const sponsorLevels = [
    { level: diamond, heading: { en: "Diamond", fr: "Diamant" }, size: [5, 5, 4] },
    { level: dinner, heading: { en: "Speaker dinner", fr: "Dîner des intervenants" }, size: [3, 3, 2] },
    { level: bronze, heading: { en: "Bronze", fr: "Bronze" }, size: [3, 3, 2] },
    { level: communityLevel, heading: { en: "Community", fr: "Communauté" }, size: [3, 3, 2] },
    { level: hosting, heading: { en: "Hosting", fr: "Hébergement" }, size: [3, 3, 2] },
    { level: partner, heading: { en: "Partners", fr: "Partenaires" }, size: [3, 3, 2] },
];

export const sponsors: Sponsor[] = [
    {
        name: "Canonical",
        logoUrl: canonicalLogo.src,
        logoDarkTheme: canonicalLogoWhite.src,
        url: "https://canonical.com",
        level: diamond,
        description: {
            en: "Canonical is the publisher of Ubuntu and provides open source software, security updates and support for enterprises and developers.",
            fr: "Canonical est l’éditeur d’Ubuntu et fournit des logiciels libres, des mises à jour de sécurité et du support aux entreprises et aux développeurs.",
        },
    },
    {
        name: "AWS",
        logoUrl: awsLogo.src,
        logoDarkTheme: awsLogoWhite.src,
        url: "https://aws.amazon.com",
        level: dinner,
        description: {
            en: "Amazon Web Services is Amazon's cloud platform, and it hosted the speaker dinner of UbuCon × PyCon Cameroon 2026.",
            fr: "Amazon Web Services est la plateforme cloud d’Amazon ; elle a offert le dîner des intervenants d’UbuCon × PyCon Cameroon 2026.",
        },
    },
    {
        name: "Apify",
        logoUrl: apifyLogo.src,
        url: "https://apify.com",
        level: bronze,
        description: {
            en: "Apify is a web scraping and automation platform, with the open source Crawlee framework and a Python SDK.",
            fr: "Apify est une plateforme d’extraction de données web et d’automatisation, avec le framework libre Crawlee et un SDK Python.",
        },
    },
    {
        name: "Valkey",
        logoUrl: valkeyLogo.src,
        logoDarkTheme: valkeyLogoWhiteBg.src,
        url: "https://valkey.io",
        level: bronze,
        description: {
            en: "Valkey is an open source, high-performance key-value datastore hosted by the Linux Foundation.",
            fr: "Valkey est une base de données clé-valeur libre et performante, hébergée par la Linux Foundation.",
        },
    },
    {
        name: "SupraPay",
        logoUrl: suprapayLogo.src,
        url: "https://www.suprapay.io",
        level: bronze,
        description: {
            en: "SupraPay is a fintech that helps African freelancers, creators and small businesses receive international payments.",
            fr: "SupraPay est une fintech qui aide les freelances, créateurs et petites entreprises africains à recevoir des paiements internationaux.",
        },
    },
    {
        name: "Trust Consulting",
        logoUrl: trustConsultingLogo.src,
        url: "https://www.linkedin.com/company/trust-consulting-sarl",
        level: bronze,
        description: {
            en: "Trust Consulting is an IT consulting and digital services firm based in Yaoundé, Cameroon.",
            fr: "Trust Consulting est un cabinet de conseil informatique et de services numériques basé à Yaoundé, au Cameroun.",
        },
    },
    {
        name: "Black Python Devs",
        logoUrl: blackPythonDevsLogo.src,
        url: "https://blackpythondevs.com",
        level: communityLevel,
        description: {
            en: "Black Python Devs is a global community that supports Black developers and developers of color in the Python ecosystem.",
            fr: "Black Python Devs est une communauté mondiale qui soutient les développeurs noirs et racisés dans l’écosystème Python.",
        },
    },
    {
        name: "CHAOSS",
        logoUrl: chaossLogo.src,
        url: "https://chaoss.community",
        level: communityLevel,
        description: {
            en: "CHAOSS is a Linux Foundation project that creates metrics and software to evaluate the health of open source communities.",
            fr: "CHAOSS est un projet de la Linux Foundation qui crée des indicateurs et des logiciels pour évaluer la santé des communautés open source.",
        },
    },
    {
        name: "Django Software Foundation",
        logoUrl: dsfLogo.src,
        url: "https://www.djangoproject.com/foundation/",
        level: communityLevel,
        description: {
            en: "The Django Software Foundation supports the development of the Django web framework and its community.",
            fr: "La Django Software Foundation soutient le développement du framework web Django et de sa communauté.",
        },
    },
    {
        name: "JetBrains",
        logoUrl: jetbrainsLogo.src,
        logoDarkTheme: jetbrainsLogoWhiteBg.src,
        url: "https://www.jetbrains.com",
        level: communityLevel,
        description: {
            en: "JetBrains makes software development tools, including the PyCharm IDE for Python.",
            fr: "JetBrains conçoit des outils de développement, dont l’IDE PyCharm pour Python.",
        },
    },
    {
        name: "DEFNA",
        logoUrl: defnaLogo.src,
        url: "https://www.defna.org",
        level: communityLevel,
        description: {
            en: "The Django Events Foundation North America runs DjangoCon US and funds Django events through its grants program.",
            fr: "La Django Events Foundation North America organise DjangoCon US et finance des événements Django grâce à son programme de subventions.",
        },
    },
    {
        name: "PythonAnywhere",
        logoUrl: pythonAnywhereLogo.src,
        url: "https://www.pythonanywhere.com",
        level: hosting,
        description: {
            en: "PythonAnywhere is an online environment for developing and hosting Python applications in the browser.",
            fr: "PythonAnywhere est un environnement en ligne pour développer et héberger des applications Python depuis le navigateur.",
        },
    },
    {
        // Partner, not a sponsor. Logo from https://cm.pycon.org.
        name: "Python Cameroon",
        logoUrl: pythonCameroonLogo.src,
        logoOnLight: true,
        url: "https://cm.pycon.org",
        level: partner,
        description: {
            en: "The Python community of Cameroon, organiser of PyCon Cameroon and co-host of UbuCon × PyCon Cameroon 2026.",
            fr: "La communauté Python du Cameroun, organisatrice de PyCon Cameroon et co-organisatrice d’UbuCon × PyCon Cameroon 2026.",
        },
    },
];
