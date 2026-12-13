## Context

The content schema ignores unknown properties. 19 of them remain from earlier CMSs, mostly blank. A few hold values that nothing shows:

| Property | What would go |
| --- | --- |
| `featured_image` | Paths to pictures at the old image host, for edge cases, double conversion, decoupled architectures, information design, legacy CMS and voice-first UX |
| `image_caption` | "The edge of town in Sorano, Italy." and "The Tomb of Tut Ankh Amun, Luxor, Egypt, by Nick Gracilla 2019." |
| `image` | `./odd-foraging.jpeg` on the urban foraging post; the picture stays in its folder |
| `overline` | Six short labels, such as "Voice Design" |
| `highlight` | An old featured flag, replaced by `favorite` |

## Goals / Non-Goals

**Goals:** every note has the same properties, only supported ones, and a warning when that slips.
**Non-goals:** showing image captions (backlog); changing supported properties; `sources/`; the empty `tags/static-sites.md`.

## Decisions

- **Remove, don't archive.** Git history keeps every value, and the table above records the ones that might be wanted.
- **Restore six featured pictures as covers,** before their `featured_image` lines go. They are at `https://res.cloudinary.com/neotericdesign/image/upload` plus the path:

  | Post | Path |
  | --- | --- |
  | build-a-voice-first-ux-with-apple-health | `/v1615304317/temp-cover.jpg` |
  | edge-cases-define-the-shape-of-your-product | `/v1617113931/edge-sorano-italy.jpg` |
  | how-modern-websites-double-conversion | `/v1635433192/IMG_1982.jpg` |
  | decoupled-architectures-complex-problems | `/v1635433362/DSC_0144.jpg` |
  | when-should-information-design-disrupt-the-flow | `/v1617392872/20210402-info-design-disrupt.jpg` |
  | what-is-a-legacy-content-management-system | `/v1644295325/IMG_5111_2.jpg` |

  Each keeps its file name, is turned upright, scaled to the vault's size limit and stripped of camera metadata.
- **The scanning tools post keeps no cover.** Its `gear_2.jpg` path is from an older repository and no copy was found.
- **One list of supported properties,** checked by the vault check and by a test on the template. Warn only for notes.
- **Blank is safe.** The schema already reads a blank value as absent for every property but `title`, and `date` on posts, which no post lacks.
- **Only property lines change.** Missing ones are added at the end of the front matter; existing lines keep their order and bodies are left byte for byte.
- **Dates don't move.** The note edits are committed on their own and that commit is added to `updated-ignore.txt`.

## Risks

- The old image host is not ours to rely on. If a picture fails to download, stop and keep that post's property.
- A property you keep for your own use would be reported; add it to the list or live with the warning.
- A blank `draft` publishes. The template still sets `draft: true` for new posts.
