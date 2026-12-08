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

- Keep repeatable Financial Master Data browser acceptance checks in `scripts/fmd_crud/run_crud.py`; use an isolated browser context so test records never touch the user's preview storage.
- Keep enterprise-system navigation in a separate registry around the canonical Finance tree so the parent domain does not change Finance routes, data, or internal hierarchy.
- Keep canonical Governance hierarchy data and its source-integrity checks separate from the Finance tree so Governance registration cannot alter Finance behavior.
