# The Sof-power

Sofía Barreto’s static site. Jekyll renders the Markdown content and Liquid templates using a port of the [Xuan theme](https://github.com/jhq223/xuan).

## Preview locally

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000).

## Content and theme

- The blog index is in `_services/opinion.md`. The essays and opinion pieces are in `essays/` and `opinion/`.
- Topic landing pages are in `_services/`. Comparative Politics entries are in `_team/`.
- The navigation is in `_data/menus.yml`, with the topic index linked from `_includes/header.html`.
- Site-specific CSS is in `assets/css/site.css`.
- The Xuan styles in `assets/css/xuan/` were compiled from upstream commit `e0a85313077c0bfd51bac2fa78dbf457992c2b8b`. To update them, compile upstream `sass/style.scss`, `sass/fonts.scss`, and `sass/icons.scss` with Dart Sass and keep the resulting files in that directory. Jekyll serves them directly.
