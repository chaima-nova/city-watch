<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- All screens read data only through query options in `src/lib/data/api.ts` typed by `src/lib/data/types.ts`; never hard-code domain data in UI — keeps the backend swappable.
- With no backend configured (`VITE_ECOGUARDIAN_API` unset) fetchers return empty results and screens show honest empty states — the product must never display invented data.
- Demo requests use a validated public server function with server-controlled recipient, plain-text fields, Resend gateway credentials, and provider acceptance before success — prevents secret exposure and false submission claims.
- Use Framer Motion for coordinated 3D architecture interactions and honor reduced-motion settings — keeps complex spatial motion accessible and consistent.
- Render supporter marks from project-managed assets in an accessible, reduced-motion-aware ticker — keeps partner branding consistent and lightweight.
- Use the same transparent logo asset in header and footer, with a resized, padded public favicon derived from it — keeps brand artwork consistent without shipping a large browser icon.
- City Watch, City Memory, Discoveries, Evidence and Early Warnings preview fictional samples from `src/lib/data/sample-*.ts`, always badged as sample/illustrative — an explicit, labeled exception to the empty-state rule requested by the user.
