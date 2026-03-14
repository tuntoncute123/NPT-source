import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const NEW_WHY_CHOOSE_US = `<section id="why-choose-us">
            <div class="container">
                <div class="why-left text-center">
                <h2 class="red text-shadown">Quy trình làm việc chuyên nghiệp</h2>
                <p class="text">Sở hữu hàng trăm mẫu giao diện thiết kế hiện đại, 
                    tích hợp đầy đủ chức năng giúp bạn có thể dễ dàng thao tác chỉnh sửa theo mong muốn.
                    Website dễ dàng lên TOP Google trong lần đầu submit. Cam kết không phát sinh bất kì thêm chi phí nào.</p>
                <div class="why-modul">
                    <div class="row">
                        <div class="col-md col-6">
                            <div class="process-step mb-3 aos-init aos-animate" data-aos="fade-right" data-aos-duration="1500">
                                <div class="row">
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="st-icon step1-icon">
                                            <img src="https://southteam.vn/wp-content/themes/southteam/images/qt.png" alt="Thiết kế Website chuyên nghiệp uy tín" data-lazy-src="https://southteam.vn/wp-content/themes/southteam/images/qt.png" data-ll-status="loaded" class="entered lazyloaded"><noscript><img src="https://southteam.vn/wp-content/themes/southteam/images/qt.png" alt="Thiết kế Website chuyên nghiệp uy tín"></noscript>
                                        </div>	
                                    </div>
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="step-ct st1">
                                            <span>Tìm hiểu và tư vấn<br> xây dựng Website</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md col-6">
                            <div class="process-step mb-3 aos-init aos-animate" data-aos="fade-right" data-aos-duration="1500">
                                <div class="row">
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="st-icon step2-icon">
                                            <img src="https://southteam.vn/wp-content/themes/southteam/images/qt2.png" alt="Thiết kế Website tại tphcm" data-lazy-src="https://southteam.vn/wp-content/themes/southteam/images/qt2.png" data-ll-status="loaded" class="entered lazyloaded"><noscript><img src="https://southteam.vn/wp-content/themes/southteam/images/qt2.png" alt="Thiết kế Website tại tphcm"></noscript>
                                        </div>
                                    </div>
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="step-ct st2">
                                            <span>Báo giá, tạo ý tưởng <br>&amp; Demo giao diện Website</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md col-6">
                            <div class="process-step mb-3 aos-init aos-animate" data-aos="fade-bottom" data-aos-duration="1500">
                                <div class="row">
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="st-icon step3-icon">
                                            <img src="https://southteam.vn/wp-content/themes/southteam/images/qt3.png" alt="Thiết kế Website uy tín" data-lazy-src="https://southteam.vn/wp-content/themes/southteam/images/qt3.png" data-ll-status="loaded" class="entered lazyloaded"><noscript><img src="https://southteam.vn/wp-content/themes/southteam/images/qt3.png" alt="Thiết kế Website uy tín"></noscript>
                                        </div>
                                    </div>
                                    <div class="col-md-12 col-sm-12 col-xs-12">
                                        <div class="step-ct st3">
                                            <span>Ký hợp đồng <br>thiết kế Website</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md col-6">
                            <div class="process-step mb-3 aos-init aos-animate" data-aos="fade-left" data-aos-duration="1500">
                                <div class="row">
                                    <div class="col-md-12 col-ms-12 col-xs-12">
                                        <div class="st-icon step4-icon">
                                            <img src="https://southteam.vn/wp-content/themes/southteam/images/qt4.png" alt="Thiết kế Website uy tín giá rẻ tại tphcm" data-lazy-src="https://southteam.vn/wp-content/themes/southteam/images/qt4.png" data-ll-status="loaded" class="entered lazyloaded"><noscript><img src="https://southteam.vn/wp-content/themes/southteam/images/qt4.png" alt="Thiết kế Website uy tín giá rẻ tại tphcm"></noscript>
                                        </div>
                                    </div>
                                    <div class="col-md-12 col-ms-12 col-xs-12">
                                        <div class="step-ct st4">
                                            <span>Xây dựng Module <br>&amp; hoàn thiện Website</span>
                                        </div>
                                    </div>
                                </div>					
                            </div>
                        </div>
                        <div class="col-md">
                            <div class="process-step aos-init aos-animate" data-aos="fade-left" data-aos-duration="1500">
                                <div class="row">
                                    <div class="col-md-12 col-ms-12 col-xs-12">
                                        <div class="st-icon step5-icon">
                                            <img src="https://southteam.vn/wp-content/themes/southteam/images/qt5.png" alt="Nghiệm thu thanh lý hợp đồng" data-lazy-src="https://southteam.vn/wp-content/themes/southteam/images/qt5.png" data-ll-status="loaded" class="entered lazyloaded"><noscript><img src="https://southteam.vn/wp-content/themes/southteam/images/qt5.png" alt="Nghiệm thu thanh lý hợp đồng"></noscript>
                                        </div>
                                    </div>
                                    <div class="col-md-12 col-ms-12 col-xs-12">
                                        <div class="step-ct st5">
                                            <span>Nghiệm thu, thanh lý HĐ <br>&amp; Chuyển giao công nghệ</span>
                                        </div>
                                    </div>
                                </div>	
                            </div>
                        </div>
                    </div>
            </div>
                </div>
				</div>
        </section>`;

const SITE_ORIGIN = 'https://southteam.vn';
const PAGE_SITEMAPS = [
    `${SITE_ORIGIN}/page-sitemap.xml`,
    `${SITE_ORIGIN}/danh-muc-sitemap.xml`,
];
const LISTING_SEEDS = [{
        url: `${SITE_ORIGIN}/giao-dien-website-mau/`,
        pattern: /https:\/\/southteam\.vn\/giao-dien-website-mau\/page\/\d+\/?/gi,
    },
    {
        url: `${SITE_ORIGIN}/du-an-da-thuc-hien/`,
        pattern: /https:\/\/southteam\.vn\/du-an-da-thuc-hien\/page\/\d+\/?/gi,
    },
];
const SKIP_SCRIPT_PATTERNS = ['googletagmanager.com'];
const __dirname = path.dirname(fileURLToPath(
    import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../public/site-data.json');

function normalizePath(pathname) {
    if (!pathname || pathname === '/') {
        return '/';
    }

    const withoutQuery = pathname.split('?')[0].split('#')[0];
    const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;

    return withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/') ?
        withLeadingSlash.slice(0, -1) :
        withLeadingSlash;
}

function decodeEntities(value) {
    return value
        .replace(/&#038;/g, '&')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

async function fetchText(url) {
    const response = await fetch(url, {
        headers: {
            'user-agent': 'southteam-react-mirror-sync',
        },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }

    return response.text();
}

async function collectSitemapUrls() {
    const urls = new Set([`${SITE_ORIGIN}/`]);

    for (const sitemapUrl of PAGE_SITEMAPS) {
        const xml = await fetchText(sitemapUrl);
        const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/gi)].map((match) => decodeEntities(match[1].trim()));
        matches.forEach((url) => urls.add(normalizeMirrorUrl(url)));
    }

    return urls;
}

function normalizeMirrorUrl(url) {
    const parsedUrl = new URL(url);
    const normalizedPath = normalizePath(parsedUrl.pathname);

    return normalizedPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}/`;
}

async function collectListingPages() {
    const urls = new Set();

    for (const listing of LISTING_SEEDS) {
        const html = await fetchText(listing.url);
        urls.add(normalizeMirrorUrl(listing.url));

        const matches = [...html.matchAll(listing.pattern)].map((match) => normalizeMirrorUrl(match[0]));
        matches.forEach((url) => urls.add(url));

        const pageNumbers = matches
            .map((url) => Number(url.match(/\/page\/(\d+)\/?$/i)?.[1] || 0))
            .filter((pageNumber) => pageNumber > 1);
        const lastPage = pageNumbers.length > 0 ? Math.max(...pageNumbers) : 1;

        if (lastPage > 1) {
            const seedPath = normalizePath(new URL(listing.url).pathname);
            const seedBase = seedPath === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${seedPath}`;

            for (let pageIndex = 2; pageIndex <= lastPage; pageIndex += 1) {
                urls.add(normalizeMirrorUrl(`${seedBase}/page/${pageIndex}/`));
            }
        }
    }

    return urls;
}

function extractTitle(html) {
    const match = html.match(/<title>([\s\S]*?)<\/title>/i);
    return match ? decodeEntities(match[1].trim()) : 'South Team';
}

function extractBodyClass(attributes) {
    const classMatch = attributes.match(/class=(['"])(.*?)\1/i);
    return classMatch ? classMatch[2].trim() : '';
}

function rewriteInternalHref(html) {
    return html.replace(/href=(['"])(https?:\/\/(?:www\.)?southteam\.vn([^'"#>]*)(#[^'">]*)?)\1/gi, (_, quote, _fullUrl, rawPath = '', hash = '') => {
        const decodedPath = decodeEntities(rawPath || '/');
        const normalized = normalizePath(decodedPath || '/');

        if (
            normalized.startsWith('/wp-content/') ||
            normalized.startsWith('/wp-json/') ||
            normalized.startsWith('/xmlrpc.php') ||
            normalized.startsWith('/feed') ||
            normalized.startsWith('/comments/feed') ||
            normalized.endsWith('.xml') ||
            normalized.endsWith('.jpg') ||
            normalized.endsWith('.jpeg') ||
            normalized.endsWith('.png') ||
            normalized.endsWith('.webp') ||
            normalized.endsWith('.gif') ||
            normalized.endsWith('.svg') ||
            normalized.endsWith('.pdf')
        ) {
            return `href=${quote}${SITE_ORIGIN}${decodedPath}${hash}${quote}`;
        }

        const localPath = normalized === '/' ? '/' : `${normalized}/`;
        return `href=${quote}${localPath}${hash}${quote}`;
    });
}

function applyHomeOuterHtmlShape(html, path) {
    if (path !== '/') {
        return html;
    }

    return html
        .replace(
            /<li id="menu-item-48" class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-48"><a href="#">Dịch vụ<\/a>/,
            '<li id="menu-item-48" class="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-48"><i class="fa fa-plus d-lg-none"></i><a href="#">Dịch vụ</a>',
        )
        .replace(
            /<li id="menu-item-15" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-15"><a href="\/giao-dien-website-mau\/">Giao diện website mẫu<\/a>/,
            '<li id="menu-item-15" class="menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-15"><i class="fa fa-plus d-lg-none"></i><a href="/giao-dien-website-mau/">Giao diện website mẫu</a>',
        )
        .replace(
            /<div class="smooth-transition-loader mimic-ajax"(?![^>]*style=)/,
            '<div class="smooth-transition-loader mimic-ajax" style="display: none;"',
        )
        .replace(
            /<a href="#page" class="gotop"(?![^>]*style=)/,
            '<a href="#page" class="gotop" style="right: -55px;"',
        )
        .replace(
            /<section id="why-choose-us">[\s\S]*?<\/section>/,
            NEW_WHY_CHOOSE_US,
        );
}

function sanitizeBodyHtml(html, path) {
    return applyHomeOuterHtmlShape(
        rewriteInternalHref(html)
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<base[\s\S]*?>/gi, ''),
        path,
    );
}

function extractThemeAssets(html) {
    const inlineStyles = [...html.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)].map((match) => match[0]);
    const css = [...html.matchAll(/(https?:\/\/[^"'\s>]+\.css[^"'\s>]*)/gi)].map((match) => decodeEntities(match[1]));
    const scripts = [...html.matchAll(/(https?:\/\/[^"'\s>]+\.js[^"'\s>]*)/gi)]
        .map((match) => decodeEntities(match[1]))
        .filter((src) => !SKIP_SCRIPT_PATTERNS.some((pattern) => src.includes(pattern)));

    return {
        inlineStyles: [...new Set(inlineStyles)],
        css: [...new Set(css)],
        scripts: [...new Set(scripts)],
    };
}

function extractSnapshot(html, sourceUrl) {
    const bodyMatch = html.match(/<body([^>]*)>([\s\S]*?)<\/body>/i);

    if (!bodyMatch) {
        throw new Error(`No body tag found in ${sourceUrl}`);
    }

    const path = normalizePath(new URL(sourceUrl).pathname);

    return {
        path,
        title: extractTitle(html),
        bodyClass: extractBodyClass(bodyMatch[1]),
        bodyHtml: sanitizeBodyHtml(bodyMatch[2].trim(), path),
        sourceUrl,
    };
}

async function buildSnapshots(urls) {
    const pages = {};

    for (const url of urls) {
        const html = await fetchText(url);
        const snapshot = extractSnapshot(html, url);
        pages[snapshot.path] = snapshot;
        console.log(`Synced ${snapshot.path}`);
    }

    return pages;
}

async function main() {
    const baseHtml = await fetchText(`${SITE_ORIGIN}/`);
    const theme = extractThemeAssets(baseHtml);
    const sitemapUrls = await collectSitemapUrls();
    const listingUrls = await collectListingPages();
    const allUrls = [...new Set([...sitemapUrls, ...listingUrls])].sort();
    const pages = await buildSnapshots(allUrls);
    const payload = {
        source: SITE_ORIGIN,
        syncedAt: new Date().toISOString(),
        theme,
        pages,
    };

    await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(`Saved ${Object.keys(pages).length} routes to ${OUTPUT_PATH}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});