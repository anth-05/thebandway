#!/bin/sh
# Render runs this. It copies only the website files to dist/.
set -e
rm -rf dist
mkdir dist
cp -r *.html robots.txt sitemap.xml site.webmanifest css js img fonts nl dist/
