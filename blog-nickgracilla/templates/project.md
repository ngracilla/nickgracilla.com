<%*
const name = await tp.system.prompt("Project name:");
if (!name) {
    new Notice("Project creation canceled.");
    return;
}
const theme = await tp.system.prompt("Theme folder, such as tech or culinary/baking (blank for none):") ?? "";

// The file is named for the project; the title keeps your capitals and punctuation.
const fileName = name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

let folder = "projects";
for (const part of theme.toLowerCase().split("/").map((p) => p.trim().replace(/\s+/g, "-")).filter(Boolean)) {
    folder += `/${part}`;
    if (!app.vault.getAbstractFileByPath(folder)) await app.vault.createFolder(folder);
}
await tp.file.move(`${folder}/${fileName}`);
%>---
title: <% JSON.stringify(name) %>
vision:
status: idea
start:
end:
posts:
featured: false
draft: false
---

What is it, and why?
