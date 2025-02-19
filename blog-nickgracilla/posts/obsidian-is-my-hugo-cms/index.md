---
title: Obsidian is the perfect Hugo CMS
slug: obsidian-is-my-hugo-cms
description: 
tags: 
date: 2025-02-14
draft: true
image: 
layout: 
excludeSearch: false
unlisted: false
---
# The Inspiration 

Steph Ango — [kepano](https://x.com/kepano) on X and the current CEO of [Obsidian](https://obsidian.md) — posted a summary of his Obsidian → Jekyll → Github → site deployment back in December, and it made me realize my entire "write in Obsidian, copy and paste markdown to VS Code, edit, deploy to Hugo site" workflow needed an immediate upgrade. 

{{< x user="kepano" id="1869857708394086450" >}}

History: 
### Previously I used front matter CMS. [](http://localhost:49636/#previously-i-used-front-matter-cms)

- integrated in my coding environment, Visual Studio Code
- working with text was ok – but very markdown, not enjoyable
- very good media manager, which I don’t have in this approach
- good taxonomy management, which we can get with tag manager
- integrated git of course, but that’s plugin managed
- feels very CLOSE to the publishign and code work: instead of closer to the content.


# My Obsidian, Hugo, Netlify publishing workflow

1. Create a new Note in Obsidian with Templater, which creates the note folder based on the title and creates the note with automated YAML front matter
2. Write in Obsidian
3. Preview locally using XXX
4. Push to Gitlab, which triggers 
5. Auto-deployment of changes to Netlify 


## Conversion process








{{% steps %}}

### Migrate legacy content file structure to use page bundles

```bash
find ./content -type f -name "*.md" ! -name "index.md" ! -name "_index.md" | while read -r file; do dir=$(dirname "$file"); filename=$(basename "$file" .md); bundle_dir="$dir/$filename"; mkdir -p "$bundle_dir"; mv "$file" "$bundle_dir/index.md"; echo "Migrated $file to $bundle_dir/index.md"; done
```

### Migrate any legacy TOML to YAML 

```bash
hugo convert toYAML --output content_as_yaml --unsafe
```

in `hugo.yaml` configuration file, set 

```yaml
contentDir: content_as_yaml
```

and preview / QA the site for any issues or errors. 

### Rename Hugo content directory, and setup as Vault in Obsidian  

Manage vaults > open folder as vault > open new directory



### Configure Obsidian

Obsidian Settings > Files and links > Use Wikilinks : off
Default location for new attachments: same folder as current file
new link format: relative path to file


### Configure Hugo's link rendering

render-link.html

### Use Templater to generate Notes with YAML front matter and folder structure


### Have Hugo ignore the template folder


### Write!

{{% /steps %}}






Other approaches: 

- great research:
    - https://jacobian.org/til/hugo-obsidian/
    - https://oscarmlage.com/posts/hugo-and-obsidian/


Consider plugins: 

- Enable auto-publishing from Obsidian:
    - https://github.com/kepano/obsidian-permalink-opener
    - obsidian-git



