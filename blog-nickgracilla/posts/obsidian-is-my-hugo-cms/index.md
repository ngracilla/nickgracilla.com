---
title: Obsidian is the perfect Hugo CMS
slug: obsidian-is-my-hugo-cms
description: The perfect writing app, driving the best static site generator
tags:
  - static-websites
  - website-development
date: 2025-02-14
draft: true
image: 
layout: 
excludeSearch: false
unlisted: false
---
Steph Ango — [kepano](https://x.com/kepano) on X and the current CEO of [Obsidian](https://obsidian.md) — posted a summary of his Obsidian → Jekyll → Github → site deployment back in December, and it made me realize it was time to upgrade my "write in Obsidian, copy and paste markdown to Visual Studio Code, edit, deploy to Hugo site" workflow needed an immediate upgrade. 

{{< x user="kepano" id="1869857708394086450" >}}

## My prior Hugo workflow: thank you Front Matter CMS

The unfortunately named [Front Matter CMS](https://frontmatter.codes) is an excellent headless CMS. It integrates directly into Visual Studio Code, provides a very very good media manager, excellent taxonomy management, and is integrated into git for publishing. I have loved working with it. 

However. 

Working within VS Code is literally working in the code environment. The experience of handling text, and thinking about writing, always seems to take third seat to everything else. I want an writing and publishing environment where I'm as close to the content as I can be — that's why I always brainstormed, and drafted, in Obsidian. Which saves markdown files.  Which Hugo uses for content. 

## My Obsidian + Hugo workflow

1. In Obsidian, create a new Note, using the Templater community plugin. It creates the note with YAML front matter, in a named Hugo bundle folder.
2. Write in Obsidian. Edit the front matter with Obsidian's beautiful Properties view. 
3. Preview locally, with `hugo server` 
4. Push to Gitlab, which triggers automatic deployments of the site on Netlify. 

The process is so easy and fun, I've noticed an uptick in my writing *and publishing* already. Things just aren't sitting around in draft mode as they were before, waiting for a edit round in VS Code. 


## How to integrate Obsidian as your Hugo CMS

{{% steps %}}

### Migrate legacy content file structure to use page bundles

There are many ways to handle markdown content in Hugo: I chose to use [page bundles](https://gohugo.io/content-management/page-bundles/). This helps my experience in Obsidian, since each post can now live in a folder, and all its image assets can live there too. I use the command line to automatically create the folders and rename files: 

```bash
find ./content -type f -name "*.md" ! -name "index.md" ! -name "_index.md" | while read -r file; do
    # Get the directory of the file
    dir=$(dirname "$file")
    
    # Get the filename without the .md extension
    filename=$(basename "$file" .md)
    
    # Define the bundle directory
    bundle_dir="$dir/$filename"
    
    # Create the bundle directory if it doesn't exist
    mkdir -p "$bundle_dir"
    
    # Move the file into the bundle directory as index.md
    mv "$file" "$bundle_dir/index.md"
    
    # Print a message indicating the migration
    echo "Migrated $file to $bundle_dir/index.md"
done
```

### Migrate legacy TOML to YAML 

In Hugo, I preferred writing TOML.  But Obsidian supports only YAML for it's front matter. No big deal: I won't be seeing it much in Obsidian, anyway. 

```bash
hugo convert toYAML --output content_as_yaml --unsafe
```

in `hugo.yaml` configuration file, set 

```yaml
contentDir: content_as_yaml
```

and QA the site for any issues or errors. 
### Rename the Hugo content directory, and set it as an Obsidian vault

In my early prototyping, I was really annoyed that I couldn't rename a vault, in Obsidian, to be semantically meaningful, without renaming the folder itself: that left me with a lot of vaults called "content" that were pointing to my test Hugo sites.  But, of course, you can name your Hugo content folder anything you like, and then see that name in Obsidian! 

So: rename `content_as_yaml` to something meaningful, set the `contentDir:` parameter in `hugo.yaml`, and in Obsidian, manage vaults > open folder as vault > open new directory

### Refine Obsidian behaviors

We'll need to adjust a few default Obsidian configurations: 

* 


Obsidian Settings > Files and links > Use Wikilinks : off
Default location for new attachments: same folder as current file
new link format: relative path to file


### Configure Hugo's link rendering

render-link.html

### Ignore the obsidian workspace

Add `.obsidian/workspace.json` to your `.gitignore` file.
git rm --cached .obsidian/workspace.json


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



