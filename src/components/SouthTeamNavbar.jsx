const LOGO_SRC = 'https://southteam.vn/wp-content/themes/southteam/images/logo-white.png';

function withCurrentClass(baseClassName, isCurrent, currentClassName = 'current-menu-item') {
    return isCurrent ? `${baseClassName} ${currentClassName}` : baseClassName;
}

export default function SouthTeamNavbar({ pathname }) {
    const isHome = pathname === '/';
    const isAbout = pathname.startsWith('/gioi-thieu');
    const isService = pathname.startsWith('/dich-vu');
    const isPricing = pathname.startsWith('/bang-gia-thiet-ke-website') || pathname.startsWith('/bang-gia-hosting');
    const isTemplate = pathname.startsWith('/giao-dien-website-mau') || pathname.startsWith('/danh-muc');
    const isProject = pathname.startsWith('/du-an-da-thuc-hien');
    const isContact = pathname.startsWith('/lien-he');

    const homeClass = withCurrentClass(
        'menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-13',
        isHome,
        'current-menu-item page_item page-item-2 current_page_item',
    );

    return (
        <header id="masthead" className="site-header">
            <div className="middle-header">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-2 col-8">
                            <div className="logo-site">
                                <a href="/" title="Thiết kế website chuyên nghiệp">
                                    <img
                                        src={LOGO_SRC}
                                        alt="Thiết kế Website chuyên nghiệp"
                                        data-lazy-src={LOGO_SRC}
                                        data-ll-status="loaded"
                                        className="entered lazyloaded"
                                    />
                                    <noscript>
                                        <img src={LOGO_SRC} alt="Thiết kế Website chuyên nghiệp" />
                                    </noscript>
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-10 col-4">
                            <div className="primery-menu">
                                <div className="menu-menu-chinh-container">
                                    <ul id="primary-menu" className="menu">
                                        <li id="menu-item-13" className={homeClass}>
                                            <a href="/" aria-current={isHome ? 'page' : undefined}>Trang chủ</a>
                                        </li>
                                        <li
                                            id="menu-item-156"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-post_type menu-item-object-page menu-item-156',
                                                isAbout,
                                            )}
                                        >
                                            <a href="/gioi-thieu/">Giới thiệu</a>
                                        </li>
                                        <li
                                            id="menu-item-48"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-48',
                                                isService,
                                            )}
                                        >
                                            <i className="fa fa-plus d-lg-none" />
                                            <a href="#">Dịch vụ</a>
                                            <ul className="sub-menu">
                                                <li id="menu-item-71" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-71">
                                                    <a href="/dich-vu/thiet-ke-website/">Thiết kế Website</a>
                                                </li>
                                                <li id="menu-item-67" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-67">
                                                    <a href="/dich-vu/dich-vu-quan-tri-website/">Quản trị Website</a>
                                                </li>
                                                <li id="menu-item-70" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-70">
                                                    <a href="/dich-vu/marketing-online/">Marketing Online</a>
                                                </li>
                                                <li id="menu-item-69" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-69">
                                                    <a href="/dich-vu/google-adwords/">Google Ads</a>
                                                </li>
                                                <li id="menu-item-68" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-68">
                                                    <a href="/dich-vu/viet-bai-chuan-seo/">Viết bài chuẩn SEO</a>
                                                </li>
                                            </ul>
                                        </li>
                                        <li
                                            id="menu-item-49"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-post_type menu-item-object-page menu-item-49',
                                                isPricing,
                                            )}
                                        >
                                            <a href="/bang-gia-thiet-ke-website/">Bảng giá</a>
                                        </li>
                                        <li
                                            id="menu-item-15"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children menu-item-15',
                                                isTemplate,
                                            )}
                                        >
                                            <i className="fa fa-plus d-lg-none" />
                                            <a href="/giao-dien-website-mau/">Giao diện website mẫu</a>
                                            <ul className="sub-menu">
                                                <li id="menu-item-72" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-72">
                                                    <a href="/danh-muc/mau-giao-dien-website-ban-hang/">Mẫu Website bán hàng</a>
                                                </li>
                                                <li id="menu-item-75" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-75">
                                                    <a href="/danh-muc/mau-website-gioi-thieu/">Mẫu Website giới thiệu</a>
                                                </li>
                                                <li id="menu-item-76" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-76">
                                                    <a href="/danh-muc/mau-website-thoi-trang/">Mẫu Website thời trang</a>
                                                </li>
                                                <li id="menu-item-73" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-73">
                                                    <a href="/danh-muc/mau-website-bds/">Mẫu Website BĐS</a>
                                                </li>
                                                <li id="menu-item-74" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-74">
                                                    <a href="/danh-muc/mau-website-du-lich/">Mẫu Website du lịch</a>
                                                </li>
                                                <li id="menu-item-78" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-78">
                                                    <a href="/danh-muc/mau-website-khach-san/">Mẫu Website khách sạn</a>
                                                </li>
                                                <li id="menu-item-77" className="menu-item menu-item-type-taxonomy menu-item-object-danh-muc menu-item-77">
                                                    <a href="/danh-muc/mau-website-xay-dung/">Mẫu Website xây dựng</a>
                                                </li>
                                            </ul>
                                        </li>
                                        <li
                                            id="menu-item-2323"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-post_type menu-item-object-page menu-item-2323',
                                                isProject,
                                            )}
                                        >
                                            <a href="/du-an-da-thuc-hien/">Các dự án</a>
                                        </li>
                                        <li
                                            id="menu-item-17"
                                            className={withCurrentClass(
                                                'menu-item menu-item-type-post_type menu-item-object-page menu-item-17',
                                                isContact,
                                            )}
                                        >
                                            <a href="/lien-he/">Liên hệ</a>
                                        </li>
                                    </ul>
                                </div>
                                <a className="btn-regis" data-toggle="modal" data-target="#regis-all">
                                    Đăng ký ngay
                                </a>
                            </div>
                            <a className="mobile-menu hidden-lg-up pull-right" href="javascript:;">
                                <span />
                                <span />
                                <span />
                                <span />
                                <span />
                                <span />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
