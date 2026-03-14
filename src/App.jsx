import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SouthTeamNavbar from './components/SouthTeamNavbar.jsx';

const EMPTY_SITE_DATA = {
    source: 'https://southteam.vn',
    syncedAt: null,
    theme: {
        css: [],
        scripts: [],
        inlineStyles: [],
    },
    pages: {},
};

const HOME_BODY_DATA_ATTRIBUTES = {
    'data-testim-main-word-scripts-loaded': 'true',
    'data-aos-easing': 'ease',
    'data-aos-duration': '400',
    'data-aos-delay': '0',
};

function normalizePath(pathname) {
    if (!pathname || pathname === '/') {
        return '/';
    }

    const sanitizedPath = pathname.split('?')[0].split('#')[0];
    const withLeadingSlash = sanitizedPath.startsWith('/') ? sanitizedPath : `/${sanitizedPath}`;

    return withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')
        ? withLeadingSlash.slice(0, -1)
        : withLeadingSlash;
}

function ensureThemeStyles(theme) {
    theme.inlineStyles.forEach((styleMarkup, index) => {
        const styleId = `southteam-inline-style-${index}`;

        if (document.getElementById(styleId)) {
            return;
        }

        const template = document.createElement('template');
        template.innerHTML = styleMarkup.trim();
        const styleNode = template.content.firstElementChild;

        if (!styleNode) {
            return;
        }

        styleNode.id = styleId;
        document.head.appendChild(styleNode);
    });

    theme.css.forEach((href, index) => {
        const selector = `link[data-southteam-css="${index}"]`;

        if (document.head.querySelector(selector)) {
            return;
        }

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.dataset.southteamCss = String(index);
        document.head.appendChild(link);
    });
}

function ensureThemeScripts(theme) {
    const existingScripts = document.querySelectorAll('script[data-southteam-script]');
    existingScripts.forEach((scriptNode) => scriptNode.remove());

    let chain = Promise.resolve();

    theme.scripts.forEach((src, index) => {
        chain = chain.then(
            () =>
                new Promise((resolve) => {
                    const script = document.createElement('script');
                    script.src = src;
                    script.async = false;
                    script.dataset.southteamScript = String(index);
                    script.onload = () => resolve();
                    script.onerror = () => resolve();
                    document.body.appendChild(script);
                }),
        );
    });
}

function applyHomeBodyAttributes(pathname) {
    const isHome = pathname === '/';

    Object.entries(HOME_BODY_DATA_ATTRIBUTES).forEach(([attributeName, attributeValue]) => {
        if (isHome) {
            document.body.setAttribute(attributeName, attributeValue);
            return;
        }

        document.body.removeAttribute(attributeName);
    });
}

function hydrateLazyMedia(rootNode) {
    if (!rootNode) {
        return;
    }

    rootNode.querySelectorAll('img[data-lazy-src]').forEach((imgNode) => {
        const lazySrc = imgNode.getAttribute('data-lazy-src');

        if (lazySrc) {
            imgNode.setAttribute('src', lazySrc);
            imgNode.setAttribute('data-ll-status', 'loaded');
            imgNode.classList.add('entered', 'lazyloaded');
        }

        const lazySrcSet = imgNode.getAttribute('data-lazy-srcset');
        if (lazySrcSet) {
            imgNode.setAttribute('srcset', lazySrcSet);
        }

        const lazySizes = imgNode.getAttribute('data-lazy-sizes');
        if (lazySizes) {
            imgNode.setAttribute('sizes', lazySizes);
        }
    });

    rootNode.querySelectorAll('iframe[data-lazy-src]').forEach((iframeNode) => {
        const lazySrc = iframeNode.getAttribute('data-lazy-src');
        if (lazySrc) {
            iframeNode.setAttribute('src', lazySrc);
            iframeNode.setAttribute('data-ll-status', 'loaded');
            iframeNode.classList.add('entered', 'lazyloaded');
        }
    });

    rootNode.querySelectorAll('[data-bg]').forEach((node) => {
        const backgroundImageUrl = node.getAttribute('data-bg');
        if (!backgroundImageUrl) {
            return;
        }

        node.style.backgroundImage = `url("${backgroundImageUrl}")`;
        node.setAttribute('data-ll-status', 'loaded');
        node.classList.add('entered', 'lazyloaded');
    });
}

function applyHomeOuterHtmlFixes(rootNode, pathname) {
    if (!rootNode || pathname !== '/') {
        return;
    }

    rootNode.querySelectorAll('li#menu-item-48, li#menu-item-15').forEach((menuItem) => {
        if (menuItem.querySelector('i.fa.fa-plus.d-lg-none')) {
            return;
        }

        const menuChildren = [...menuItem.children];
        const firstAnchor = menuChildren.find((childNode) => childNode.tagName === 'A');
        const plusIcon = document.createElement('i');
        plusIcon.className = 'fa fa-plus d-lg-none';

        if (firstAnchor) {
            menuItem.insertBefore(plusIcon, firstAnchor);
            return;
        }

        menuItem.prepend(plusIcon);
    });

    const transitionLoader = rootNode.querySelector('.smooth-transition-loader.mimic-ajax');
    if (transitionLoader) {
        transitionLoader.style.display = 'none';
    }

    const goTopButton = rootNode.querySelector('a.gotop');
    if (goTopButton) {
        goTopButton.style.right = '-55px';
    }

    rootNode.querySelectorAll('.aos-init').forEach((node) => {
        node.classList.add('aos-animate');
    });
}

function LoadingState() {
    return (
        <div className="southteam-loading">
            <h1>Dang tai snapshot</h1>
            <p>Ung dung dang nap du lieu dong bo tu file local site-data.json.</p>
        </div>
    );
}

function NotFound({ pathname, siteData }) {
    const liveUrl = pathname === '/' ? siteData.source : `${siteData.source}${pathname}/`;
    const availableRoutes = Object.keys(siteData.pages).slice(0, 16);

    return (
        <div className="southteam-not-found">
            <h1>Route chua duoc dong bo</h1>
            <p>
                Route <strong>{pathname}</strong> hien chua co trong snapshot local. Ban co the mo truc tiep tren site goc tai{' '}
                <a href={liveUrl}>{liveUrl}</a> hoac chay lai <code>npm run sync</code> de cap nhat.
            </p>
            <p>Mot so route da co san:</p>
            <ul>
                {availableRoutes.map((route) => (
                    <li key={route}>
                        <a href={route}>{route}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function App() {
    const location = useLocation();
    const [siteData, setSiteData] = useState(EMPTY_SITE_DATA);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const pathname = normalizePath(location.pathname);
    const page = siteData.pages[pathname];
    const pageHtml = page ? stripSnapshotHeader(page.bodyHtml) : '';

    useEffect(() => {
        document.documentElement.lang = 'vi';

        fetch('/site-data.json')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load site-data.json: ${response.status}`);
                }

                return response.json();
            })
            .then((payload) => {
                setSiteData(payload);
            })
            .catch((error) => {
                setLoadError(error.message);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!siteData.theme) {
            return;
        }

        ensureThemeStyles(siteData.theme);
        ensureThemeScripts(siteData.theme);
    }, [siteData]);

    useEffect(() => {
        if (isLoading) {
            return;
        }

        if (!page) {
            document.title = 'South Team';
            document.body.className = '';
            applyHomeBodyAttributes(pathname);
            window.scrollTo(0, 0);
            return;
        }

        document.title = page.title || 'South Team';
        document.body.className = page.bodyClass || '';
        applyHomeBodyAttributes(pathname);
        window.scrollTo(0, 0);
    }, [page, isLoading, pathname]);

    useEffect(() => {
        if (isLoading || !page) {
            return;
        }

        const shellNode = document.querySelector('.southteam-shell');
        hydrateLazyMedia(shellNode);
        applyHomeOuterHtmlFixes(shellNode, pathname);
    }, [page, isLoading, pathname]);

    if (isLoading) {
        return <LoadingState />;
    }

    if (loadError) {
        return (
            <div className="southteam-not-found">
                <h1>Khong the nap snapshot</h1>
                <p>{loadError}</p>
            </div>
        );
    }

    if (!page) {
        return <NotFound pathname={pathname} siteData={siteData} />;
    }

    const shellClassName = pathname === '/' ? 'southteam-shell southteam-shell--home' : 'southteam-shell southteam-shell--inner';

    return (
        <>
            <SouthTeamNavbar pathname={pathname} />
            <div className={shellClassName} dangerouslySetInnerHTML={{ __html: pageHtml }} />
        </>
    );
}

function stripSnapshotHeader(bodyHtml) {
    if (!bodyHtml) {
        return '';
    }

    return bodyHtml
        .replace(/<header id="masthead"[\s\S]*?<\/header><!-- #masthead -->/i, '')
        .replace(/<header id="masthead"[\s\S]*?<\/header>/i, '');
}