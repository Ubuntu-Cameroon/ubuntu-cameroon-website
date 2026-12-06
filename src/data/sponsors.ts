// Sponsors of UbuCon × PyCon Cameroon 2026, as listed in the joint event report
// (https://cm.pycon.org/report) and on https://2026.ubuntu-cm.org.
import canonicalLogo from "@/assets/sponsors/ubuntu.png";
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
import pythonAnywhereLogo from "@/assets/sponsors/pythonanywhere.svg";

export type Sponsor = {
    name: string;
    logoUrl: string;
    url: string;
    level: { en: string; fr: string };
    description: { en: string; fr: string };
};

const diamond = { en: "Diamond sponsor", fr: "Sponsor Diamant" };
const dinner = { en: "Speaker dinner sponsor", fr: "Sponsor du dîner des intervenants" };
const bronze = { en: "Bronze sponsor", fr: "Sponsor Bronze" };
const communityLevel = { en: "Community sponsor", fr: "Sponsor communautaire" };
const hosting = { en: "Hosting sponsor", fr: "Sponsor hébergement" };

export const sponsors: Sponsor[] = [
    {
        name: "Canonical",
        logoUrl: canonicalLogo.src,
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
];
