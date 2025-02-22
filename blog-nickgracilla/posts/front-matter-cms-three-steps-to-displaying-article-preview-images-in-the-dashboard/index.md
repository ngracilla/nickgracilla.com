---
authors:
  - image: https://github.com/ngracilla.png
    name: Nick Gracilla
categories: ""
date: 2023-01-31T04:25:36.856Z
description: Three steps to debug Front Matter CMS dashboard article dashboard images.
draft: false
slug: front-matter-cms-debugging-preview-images-dashboard
tags:
  - static-websites
title: "Front Matter CMS: debugging preview images in the dashboard"
---



{{< figure src="/img/frontmatter-placeholder-image.png" style="width:25%; float:right; margin:20px; border-radius:8px;" >}} The headless CMS [Front Matter](https://frontmatter.codes) has a beautiful dashboard view of your site's content — but if you're migrating a prior site, it's likely the default configurations won't load your article images to the dashboard. You'll see a series of placeholder images instead. Here are three steps to debugging this — tuned for a Hugo site migration, but applicable for any static site generator.

### Define the preview image

Of course, Front Matter needs to know what image to use in the Dashboard. Explicitly define this in your `frontmatter.jason` configuration, by adding a boolean `isPreviewImage` flag to your article image front matter. For me, that looks like:

```
{
  "title": "Hero Image",
  "name": "hero",
  "type": "image",
  "isPreviewImage": true
}
```

Reference the Front Matter [documentation on image fields](https://frontmatter.codes/docs/content-creation/fields#image) for for more information.

### Explicitly set your image path

Front Matter needs to know where your assets are stored. Define this using the `frontmatter.content.publicFolder` setting in your `frontmatter.jason` configuration. For Hugo, this is probably:

```
"frontMatter.framework.id": "hugo",
"frontMatter.content.publicFolder": "static",
```

[publicFolder documentation](https://frontmatter.codes/docs/settings#frontmatter.content.publicfolder) has the details.

### Clear the cache and reload the Dashboard

{{< figure src="/img/frontmatter-article-image.png" style="width:40%; float:left; margin:20px; border-radius:8px;" >}} This one caught me up a bit: Front Matter uses a cache to handle Dashboard images efficiently. After these configuration changes, you'll need to clear the cache and reload to see your images. In VS Code, run the command `Front Matter: Clear cache`.  That should be everything you need to see your article images load in the Dashboard.

Questions? Comments? Send me a note on [Mastadon](https://techhub.social/@nickgracilla) or [Twitter](https://twitter.com/nickgracilla).
