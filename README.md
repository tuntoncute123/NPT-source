# South Team React Mirror

Project nay dung React + Vite de tai tao giao dien hien tai cua https://southteam.vn/ bang cach dong bo snapshot HTML, CSS va JS tu site goc.

## Lenh chinh

- `npm install`: cai dependency
- `npm run sync`: lay lai snapshot moi nhat tu southteam.vn
- `npm run dev`: chay local
- `npm run build`: build production

## Cach hoat dong

- `scripts/sync-site.mjs` crawl cac route chinh, category page va mot so trang phan trang quan trong.
- Script sinh file `public/site-data.json` chua HTML body, title, class body va danh sach asset theme.
- `src/App.jsx` render lai snapshot theo URL hien tai de giu route goc cua website.

## Ghi chu

- Ban nay uu tien do giong giao dien va route so voi site hien tai.
- Neu website goc thay doi, chay lai `npm run sync` de cap nhat snapshot.