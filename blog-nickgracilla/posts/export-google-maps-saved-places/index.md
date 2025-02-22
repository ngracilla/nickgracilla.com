---
authors:
  - image: https://github.com/ngracilla.png
    name: Nick Gracilla
categories: 
cover: /img/takeout-google-maps-saved-places.png
date: 2023-08-20T15:32:10.345Z
description: Google makes it hard, but you can export your Saved Places.
draft: false
tags:
  - GIS
title: Export Google Maps Saved Places Lists
---

Search for how to export your Google Maps Saved Places Lists, and you'll get a cornucopia of out-of-date suggestions, wrong answers, and frustrating replies. It's not in Google's favor to have this well and clearly documented, and they've done a fine job creating friction for anyone trying to migrate their information out. Fortunately, thanks to [Google Takeout](https://takeout.google.com), it really is possible.

Here's how to migrate your Google Maps Saved Places Lists — and three ways that won't work, but pull other interesting Goole Maps data as well.

## Export your Google Maps Saved Places Lists

1. Head over to [Google Takeout](https://takeout.google.com).
2. There are 49 categories of data that as of today you can export from Takeout. Use the helpful "Deselect all" link to unselect them, and scroll down to...
3. **Takeout -> Saved**. This super confusing option is the only one that support exporting Saved Places Lists.

![](/img/takeout-maps-saved.png)


4. When you export, you'll receive a CSV file for each of your Saved Places Lists. The data looks like this:

![](/img/takeout-maps-saved-csv-data.png)

5. Any notes you wrote in your Saved Places List will be exported, but addresses and lat/lon GIS details aren't.  But this is a great start to owning your own GIS data!

## Other Google Maps Takeout Exports

There are three other Takeout export types that provide mapping data, but don't include your Google Maps Saved Places lists.

### Takeout: Maps (your places)

![](/img/takeout-maps-your-places.png)

This Takeout contains all your place reviews and your starred places, in GeoJSON format. Despite the name it doesn't include your saved places lists.

### Takeout: Maps

![](/img/takeout-maps-your-preferences.png)

This Takeout includes labeled places, if you use that feature — I like it for "Home," "Office," etc. It also includes a ton of preferences, uploaded photos, and more. See the preferences to configure what you want to export:

![](/img/takeout-maps-your-preferences-options.png)


### Takeout: My Maps

The confusingly named [Google My Maps](https://www.google.com/maps/about/mymaps/) is Google's efforts enable its customers to create custom maps. You can export these maps, layers, and more through this Takeout option.

![](/img/takeout-maps-my-maps.png)

***

Questions? Comments? Find me on Twitter/X [@nickgracilla](https://www.twitter.com/nickgracilla), or on Mastadon [@nickgracilla](http://techhub.social/@nickgracilla).
