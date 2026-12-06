import CommunityLogo from "@/assets/UbuntuCmSymbolWhite.svg";
import HeroPhoto from "@/assets/photos/closing-group.jpg";
import EventsHeroPhoto from "@/assets/photos/hall.jpg";
import type { ui } from "@/i18n/ui";
import { useTranslations, useTranslatedPath } from "@/i18n/utils";
import { languages, defaultLang, showDefaultLang } from "@/i18n/ui";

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

      menu: () => [
        {
          label: t("nav.ubuntu"),
          href: translatePath(`/`),
          items: [
            {
              label: t("nav.getUbuntu"),
              href: translatePath(`/ubuntu/get-ubuntu/`),
            },
            { label: t("nav.docs"), href: translatePath(`/ubuntu/docs/`) },
          ],
        },
        {
          label: t("nav.community"),
          href: translatePath(`/`),
          items: [
            { label: t("nav.about"), href: translatePath(`/about/`) },
            { label: t("nav.events"), href: translatePath(`/events/`) },
            { label: t("nav.chat"), href: translatePath(`/chat/`) },
          ],
        },
        {
          label: t("nav.contribute"),
          href: translatePath(`/contribute/`),
          items: [],
        },
      ],

      rightMenu: (page: { path: string; i18n: boolean }) => {
        const langPickerItems = (
          Object.keys(languages) as Array<keyof typeof ui>
        ).map((langCode) => {
          const label = languages[langCode];

          const translatedPath =
            !showDefaultLang && langCode === defaultLang
              ? page.path
              : `/${langCode}${page.path}`;

          return {
            label,
            href: translatedPath,
          };
        });

        return [
          {
            label: `${t("nav.language")}: ${languages[lang]}`,
            items: langPickerItems,
          },
        ];
      },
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
