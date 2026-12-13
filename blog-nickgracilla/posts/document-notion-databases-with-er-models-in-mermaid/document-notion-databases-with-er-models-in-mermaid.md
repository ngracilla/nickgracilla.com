---
cover: notion-er-diagram.png
date: 2022-06-10T17:36:28Z
description: Clarify complex Notion apps with diagrams featuring 'just enough' ER notation to get it done.
draft: false
tags:
  - work/data-engineering
title: Document Notion databases With ER models in Mermaid
shortTitle:
ai: human-written
ai_note:
coverFocus:
favorite:
toc:
canonical:
noindex:
excludeSearch:
unlisted:
---

Everyone's favorite "no-code" tool, Notion, can get surprisingly complex. To understand a template, users have to click on relations, rollups, and formulae, just to get the big picture of how things relate. There's a better way. We can create a visual diagram showing all the tables, relationships, and calculations and maintain it with Notion.

Demo time! Let's use the quintessential example: Customers place Orders for Products.

**[Mermaid](https://mermaid-js.github.io/mermaid/#/)** lets you create diagrams and visualizations using a markdown-like plain text syntax. Notion supports Mermaid. Add a `code` block on your docs page and set the language to Mermaid.

**[Entity-Relationship Models](https://mermaid-js.github.io/mermaid/#/entityRelationshipDiagram)** are often used in software engineering: imagine whiteboards full of boxes and arrows. We'll use _just enough_ to show the big picture of our complex Notion database.

**Define the entities.** By convention, I first letter cap the databases `Customers`, `Orders`, and `Products`.

**Establish relationships**. Notion uses the Relation property type to hook up databases. These might be one- or two-way — `Products` appear on `Orders` and `Orders` are displayed on `Products`, too. Although Notion can't enforce it, it's worthwhile to consider the relationship type: an `Order` has to have a `Customer`, but a `Product` might not have an `Order`. These one-or-more, zero-or-more relations create charming links between entities called Crow's foot notation. 🪶

**Define formulas as attributes.** You can add formulas as attributes to entities, using _type_ and _name._ So on `Orders`, I create a Notion property called "Rollup Total," and document it as `rollup-sum-Products-price`. That calculates the order total from the sum of the `Products` prices. On Products, I document "Purchased by" as `rollup-Customers-thru-Orders`.

The complete documentation looks like this:

[See the Mermaid ER diagram documentation as a GitHub gist](https://gist.github.com/nicfits/d1680b21e49b820c5b2507504006e5b0).

[Download a copy of this Notion template](https://ionized-growth-5f5.notion.site/Demo-Customers-Orders-Products-286be0e19c9a41d892b5638779130c97?pvs=73) and click on the Colophon to see the documentation diagrams. Let me know if you find this helpful!
