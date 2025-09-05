---
title: Publish Interactive Maps from Obsidian Map View to a Hugo Website
slug: publish-interactive-maps-from-obsidian-map-view-to-a-hugo-website
description:
tags:
date: 2025-08-24
draft: true
image:
layout:
excludeSearch: false
unlisted: false
---

## The big picture

Parse Obsidian Map View embedded geocoded links into a map.geojson support file, using a Python script during Hugo build time

Use Hugo code block overrides to replace the Obsidian markdown Map View code block with appropriate map rendering from Leaflet

Link in Leaflet Javascript into the page header conditionally, for posts that need it

Hide Map View tags with Javascript







My mapping experience: https://www.nickgracilla.com/posts/how-my-google-maps-collapsed/

Using Obsidian as a CMS: https://www.nickgracilla.com/posts/obsidian-is-my-hugo-cms/

Goals: 
- no changes to markdown, ever
- one-way publishing: obsidian, processing, website


Obsidian side: 
1. Install and configure Map View
2. encode links
3. generate map

Hugo side: 

1. decided on Leaflet
2. for any post with geolinks, generate a map.geojson with Python

```python

#!/usr/bin/env python3
import os
import re
import json

# Regex pattern to match geo-location markdown links with optional tags
# Format: [name](geo:lat,lon) tag:tagname
GEO_LINK_RE = re.compile(
    r'\[([^\]]+)\]\(geo:([0-9\.\-]+),([0-9\.\-]+)\)(?:\s+tag:([a-zA-Z0-9_-]+))?', re.IGNORECASE
)

def extract_features_from_md(md_path):
    """Extract geographic features from markdown file and convert to GeoJSON format"""
    features = []
    with open(md_path, encoding='utf-8') as f:
        for line in f:
            # Find all geo-location links in each line
            for match in GEO_LINK_RE.finditer(line):
                name = match.group(1).strip()  # Extract location name from brackets
                lat = float(match.group(2))    # Extract latitude coordinate
                lon = float(match.group(3))    # Extract longitude coordinate
                tag = match.group(4).strip() if match.group(4) else ""  # Extract optional tag
                
                # Create GeoJSON feature object for each location
                features.append({
                    "type": "Feature",
                    "properties": {
                        "name": name,
                        "iconType": tag  # Use tag as iconType for map visualization
                    },
                    "geometry": {
                        "type": "Point",
                        "coordinates": [lon, lat]  # GeoJSON uses [longitude, latitude] order
                    }
                })
    return features

def main():
    """Process all markdown files in blog directory and generate GeoJSON maps"""
    # Set the root directory to process your markdown content folder
    content_root = os.path.join(os.path.dirname(__file__), "YOUR-FOLDER-HERE")
    
    # Walk through all directories and subdirectories
    for dirpath, _, filenames in os.walk(content_root):
        all_features = []
        
        # Process each markdown file in current directory
        for fname in filenames:
            if fname.endswith('.md'):
                md_path = os.path.join(dirpath, fname)
                features = extract_features_from_md(md_path)  # Extract geo features
                all_features.extend(features)  # Add to collection
        
        # If any geo features found, create GeoJSON file
        if all_features:
            # Create complete GeoJSON structure
            geojson = {
                "type": "FeatureCollection",
                "features": all_features
            }
            
            # Write GeoJSON file to same directory as markdown files
            geojson_path = os.path.join(dirpath, "map.geojson")
            with open(geojson_path, "w", encoding="utf-8") as f:
                json.dump(geojson, f, indent=2)  # Pretty-print with indentation
            
            print(f"Wrote {len(all_features)} features to {geojson_path}")

# Run main function if script executed directly
if __name__ == "__main__":
    main()

```


## Replace the Map View code block: 

use Hugo's [code block render hooks](https://gohugo.io/render-hooks/code-blocks/) to override the mapview markdown: 

/layouts/_default/_markup/render-codeblock-mapview.html


```html

<div id="map"></div>
    <!-- Leaflet JS -->
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    <!-- Leaflet.ExtraMarkers JS -->
    <script src="https://unpkg.com/leaflet-extra-markers@1.2.1/dist/js/leaflet.extra-markers.min.js"></script>
    <script>
        // Initialize the map WITHOUT setView - will auto-fit to data later
        var map = L.map('map');

        // Add CartoDB Positron tiles for a clean, minimal map appearance
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            subdomains: 'abcd',  // Use subdomains a,b,c,d for load balancing
            maxZoom: 19
        }).addTo(map);

        // Function to return custom icons based on location type/tag
        function getIcon(iconType) {
            if (iconType === 'city') {
                // Blue city icon for urban locations
                return L.ExtraMarkers.icon({
                    icon: 'fa-city',
                    markerColor: 'blue',
                    shape: 'circle',
                    prefix: 'fa'
                });
            } else if (iconType === 'country') {
                // Red flag icon for country-level locations
                return L.ExtraMarkers.icon({
                    icon: 'fa-flag',
                    markerColor: 'red',
                    shape: 'circle',
                    prefix: 'fa'
                });
            } else if (iconType === 'swim') {
                // Green water icon for swimming locations
                return L.ExtraMarkers.icon({
                    icon: 'fa-water-ladder',
                    markerColor: 'green',
                    shape: 'circle',
                    prefix: 'fa'
                });
            } else if (iconType === 'hiking') {
                // Orange hiking icon for trail locations
                return L.ExtraMarkers.icon({
                    icon: 'fa-hiking',
                    markerColor: 'orange',
                    shape: 'circle',
                    prefix: 'fa'
                });
            } else {
                // Default blue marker for unspecified location types
                return L.ExtraMarkers.icon({
                    icon: 'fa-map-marker-alt',
                    markerColor: 'blue',
                    shape: 'circle',
                    prefix: 'fa'
                });
            }
        }

        // Load GeoJSON data from local file and add markers to map
        fetch('map.geojson')
            .then(response => response.json())  // Parse JSON response
            .then(data => {
                // Create GeoJSON layer with custom marker styling
                const geoLayer = L.geoJSON(data, {
                    pointToLayer: function(feature, latlng) {
                        let icon;
                        try {
                            // Get appropriate icon based on feature's iconType property
                            icon = getIcon(feature.properties.iconType);
                        } catch (e) {
                            // Fallback to default icon if error occurs
                            icon = getIcon();
                        }
                        // Create marker with custom icon and popup showing location name
                        return L.marker(latlng, {
                            icon: icon
                        }).bindPopup(feature.properties.name || '');
                    }
                }).addTo(map);

                // Auto-fit map view to show all loaded markers with padding
                if (geoLayer.getLayers().length > 0) {
                    map.fitBounds(geoLayer.getBounds(), { padding: [20, 20] });
                }
            });
    </script>


```



## integrate Leaflet into the header

```html


 <!-- dynamic mapping -->
 {{- if isset .Params "locations" }}
    <!-- Leaflet CSS -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
    <!-- Leaflet.ExtraMarkers CSS -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet-extra-markers@1.2.1/dist/css/leaflet.extra-markers.min.css" />
    <!-- Font Awesome CSS -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    <style>
        #map {
            width: 80vw;
            height: 60vh;
            margin-top: 20px;
        }
    </style>


```

### Hide Map View tags



```html

<!-- parse out tags, if mapping -->

<script>
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('li, p').forEach(function(el) {
    // Hide tag:xxx after <a href="geo:..."> pattern, with optional punctuation
    el.innerHTML = el.innerHTML.replace(
      /(<a\s+href="geo:[^"]+">[^<]+<\/a>)(\s+tag:[\w-]+)([.,;:]?)/g,
      function(match, link, tag, punct) {
        return link + '<span style="display:none">' + tag + '</span>' + (punct || '');
      }
    );
  });
});
</script>

```