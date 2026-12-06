import CommunityLogo from "@/assets/UbuntuCmSymbolWhite.svg";
import HeroPhoto from "@/assets/photos/closing-group.jpg";
import EventsHeroPhoto from "@/assets/photos/hall.jpg";
import type { ui } from "@/i18n/ui";
import { useTranslations, useTranslatedPath } from "@/i18n/utils";
import { defaultLang } from "@/i18n/ui";

// Ubuntu Cameroon community channels. Only list channels that really exist:
// the "Follow us" list on the home page and the footer are built from these.
export const community = {
  email: "contact@ubuntu-cm.org",
  forum: "https://discourse.ubuntu.com/c/community/circles/ubuntu-cm/424",
  whatsapp: "https://chat.whatsapp.com/CUhD5QepU3WCj5RjbxbhiM",
  linkedin: "https://www.linkedin.com/company/ubuntu-cameroon/",
  github: "https://github.com/Ubuntu-Cameroon",
  logoWorks: "https://github.com/Ubuntu-Cameroon/logo-works",
  ubucon: {
    name: "UbuCon × PyCon Cameroon 2026",
    url: "https://2026.ubuntu-cm.org",
    urlFr: "https://2026.ubuntu-cm.org/fr/",
    report:
      "https://discourse.ubuntu.com/t/event-report-ubucon-cameroon-x-pycon-cameroon-2026/89699",
    jointReport: "https://cm.pycon.org/report",
  },
  pyconCameroon: "https://cm.pycon.org",
} as const;

export const WebsiteConfig = (lang: keyof typeof ui = defaultLang) => {
  const t = useTranslations(lang);
  const translatePath = useTranslatedPath(lang);
  const siteUrl = "https://ubuntu-cm.org";
  const socialMedia = [
    { label: "Ubuntu Discourse", href: community.forum },
    { label: "WhatsApp", href: community.whatsapp },
    { label: "LinkedIn", href: community.linkedin },
    { label: "GitHub", href: community.github },
  ];
  const defaultOgImage = `${siteUrl}${HeroPhoto.src}`;

  return {
    metadata: {
      title: t("website.title"),
      shortDescription: "",
      description: t("website.description"),
      faviconSrc: "/favicon.svg",
      openGraph: {
        title: t("website.title"),
        siteName: t("website.title"),
        url: siteUrl,
        description: t("website.description"),
        type: "website",
        image: defaultOgImage,
      },
      twitter: {
        card: "summary_large_image",
        site: "",
        title: t("website.title"),
        description: t("website.description"),
        image: defaultOgImage,
      },
    },
    socialMedia,
    mainPage: {
      heroImageSrc: HeroPhoto.src,
    },
    eventsPage: {
      heroImageSrc: EventsHeroPhoto.src,
    },
    feeds: {
      forumRss: `${community.forum}.rss`,
      eventsJson: `${community.forum}.json`,
    },
    links: {
      forum: community.forum,
      chat: community.whatsapp,
    },
    navigation: {
      logoSrc: CommunityLogo.src,
      homeHref: translatePath(`/`),

      // Same groups as the Hugo draft; every entry is a real page or channel.
      menu: () => [
        {
          label: t("menu.try"),
          items: [
            { label: t("menu.download"), href: translatePath(`/ubuntu/get-ubuntu/`) },
            { label: t("nav.docs"), href: translatePath(`/ubuntu/docs/`) },
            { label: t("menu.hardware"), href: "https://ubuntu.com/certified" },
            { label: t("menu.tutorials"), href: "https://ubuntu.com/tutorials" },
          ],
        },
        {
          label: t("nav.about"),
          items: [
            { label: t("menu.aboutCommunity"), href: translatePath(`/about/`) },
            { label: t("menu.events"), href: translatePath(`/events/`) },
            { label: t("menu.sponsors"), href: `${translatePath(`/`)}#sponsors` },
          ],
        },
        {
          label: t("nav.community"),
          items: [
            { label: t("menu.forum"), href: community.forum },
            { label: t("nav.chat"), href: translatePath(`/chat/`) },
          ],
        },
        {
          label: t("menu.participate"),
          items: [
            { label: t("menu.contribute"), href: translatePath(`/contribute/`) },
            { label: t("menu.translate"), href: "https://launchpad.net/~ubuntu-l10n-fr" },
            { label: "UbuCon Cameroon", href: lang === "fr" ? community.ubucon.urlFr : community.ubucon.url },
            { label: t("menu.projects"), href: community.github },
          ],
        },
        {
          label: t("menu.follow"),
          items: [
            { label: "LinkedIn", href: community.linkedin },
            { label: "WhatsApp", href: community.whatsapp },
            { label: "GitHub", href: community.github },
            { label: "Ubuntu Discourse", href: community.forum },
          ],
        },
      ],
    },

    footer: () => ({
      copyright: t("footer.copyright"),
      links: [
        {
          label: t("footer.contactEmail"),
          href: `mailto:${community.email}`,
        },
        ...socialMedia,
      ],
    }),
  };
};
