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

- All personal content (profile, social links, experience, technologies, projects, capabilities, education) lives in typed files under `src/content/`. Components read from there; never hardcode names, dates, links or project text in components.
- Only publish facts that can be verified. Do not invent metrics, clients, testimonials, live URLs or responsibilities.
- Design tokens live in `src/styles.css` (`@theme`). Use the token utilities (`bg-surface`, `text-fg-muted`, `border-line`, `text-accent`, ...) rather than raw colours.
- Run `npm run check` before committing; run `npm run test:smoke` against a running build for browser checks.
