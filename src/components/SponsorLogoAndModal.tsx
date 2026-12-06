import { useEffect, useRef, useState } from "react";
import Markdown from "marked-react";

type SponsorLogoAndModalProps = {
    name: string;
    id: string;
    level: string;
    logoImageSrc?: string;
    darkLogoImageSrc?: string;
    logoOnLight?: boolean;
    description: string;
    url: string;
    small?: boolean;
    aboutLabel?: string;
    websiteLabel?: string;
    closeLabel?: string;
};

// The site theme is set on <html data-cm-theme> by the theme toggle.
function useSiteTheme() {
    const read = () => (document.documentElement.getAttribute("data-cm-theme") === "light" ? "light" : "dark");
    const [theme, setTheme] = useState<"light" | "dark">(read);
    useEffect(() => {
        const observer = new MutationObserver(() => setTheme(read()));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-cm-theme"] });
        return () => observer.disconnect();
    }, []);
    return theme;
}

export default function SponsorLogoAndModal(props: SponsorLogoAndModalProps) {
    const [open, setOpen] = useState(false);
    const theme = useSiteTheme();
    const opener = useRef<HTMLButtonElement>(null);
    const closer = useRef<HTMLButtonElement>(null);
    const logo = theme === "dark" && props.darkLogoImageSrc ? props.darkLogoImageSrc : props.logoImageSrc;
    const modalId = `modal-${props.id}`;

    useEffect(() => {
        if (!open) return;
        closer.current?.focus();
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    function close() {
        setOpen(false);
        opener.current?.focus();
    }

    return (
        <>
            <button
                ref={opener}
                className={`p-button--base cm-sponsor-logo${props.logoOnLight ? " cm-sponsor-logo--on-light" : ""}`}
                onClick={() => setOpen(true)}
                aria-controls={modalId}
                aria-haspopup="dialog"
            >
                {logo ? (
                    <img
                        src={logo}
                        alt={props.name}
                        loading="lazy"
                        decoding="async"
                        style={{ maxHeight: props.small ? "3rem" : "10rem" }}
                    />
                ) : (
                    <span className="cm-sponsor-logo__name">{props.name}</span>
                )}
            </button>

            <div
                className="p-modal"
                id={modalId}
                style={{ display: open ? "flex" : "none" }}
                onClick={(e) => {
                    if (e.target === e.currentTarget) close();
                }}
            >
                <section className="p-modal__dialog" role="dialog" aria-modal="true" aria-labelledby={`${modalId}-title`}>
                    <header className="p-modal__header">
                        <h2 className="p-modal__title" id={`${modalId}-title`}>{props.aboutLabel ?? "About the sponsor"}</h2>
                        <button ref={closer} className="p-modal__close" aria-label={props.closeLabel ?? "Close"} onClick={close}>
                            {props.closeLabel ?? "Close"}
                        </button>
                    </header>
                    {logo && (
                        <div className="p-logo-section__items">
                            <img src={logo} alt="" loading="lazy" decoding="async" style={{ maxHeight: "10rem", maxWidth: "100%" }} className="p-logo-section__logo" />
                        </div>
                    )}
                    <h3>{props.name}</h3>
                    <b>{props.level}</b>
                    <Markdown>{props.description}</Markdown>
                    <footer className="p-modal__footer">
                        <a className="p-button--positive u-no-margin--bottom" href={props.url} target="_blank" rel="noopener noreferrer">
                            {props.websiteLabel ?? "Visit website"}
                        </a>
                    </footer>
                </section>
            </div>
        </>
    );
}
