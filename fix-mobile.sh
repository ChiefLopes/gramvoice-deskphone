#!/bin/bash

# This script applies mobile responsiveness fixes to page.tsx
# It creates a backup and then applies sed replacements

cd /home/tomdev/Documents/coding/gramvoice-projects/deskphone-frontend

# Create backup
cp app/page.tsx app/page.tsx.backup

# Fix Testimonials Section - Stats Cards Row
sed -i 's|<div className="flex gap-\[30px\]" style={{ width: '\''803px'\'' }}>|<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[30px] w-full">|g' app/page.tsx

# Fix Testimonials - Individual stat cards width
sed -i 's|width: '\''386\.5px'\''|/* width: '\''386.5px'\'' */ minWidth: '\''0'\'', flexGrow: 1|g' app/page.tsx

# Fix Testimonials - Right image
sed -i 's|width: '\''695px'\''|/* width: '\''695px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|height: '\''688px'\''|minHeight: '\''400px'\'', height: '\''500px'\''|g' app/page.tsx

# Fix Pricing CTA Section
sed -i 's|paddingLeft: '\''100px'\'', paddingRight: '\''100px'\''|/* paddingLeft: '\''100px'\'', paddingRight: '\''100px'\'' */|g' app/page.tsx
sed -i 's|width: '\''1528px'\''|/* width: '\''1528px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''690px'\''|/* width: '\''690px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''1269px'\''|/* width: '\''1269px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx

# Fix Blog Section
sed -i 's|paddingLeft: '\''99px'\'', paddingRight: '\''97px'\''|/* paddingLeft: '\''99px'\'', paddingRight: '\''97px'\'' */|g' app/page.tsx
sed -i 's|width: '\''1531\.92px'\''|/* width: '\''1531.92px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''1530px'\''|/* width: '\''1530px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''476px'\''|/* width: '\''476px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx

# Fix CTA Section
sed -i 's|width: '\''1737px'\''|/* width: '\''1737px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''582\.2px'\''|/* width: '\''582.2px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''648px'\''|/* width: '\''648px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx
sed -i 's|width: '\''582\.1px'\''|/* width: '\''582.1px'\'' */ maxWidth: '\''100%'\''|g' app/page.tsx

echo "Mobile fixes applied! Backup saved as app/page.tsx.backup"
echo "Test the page and if issues arise, restore with: cp app/page.tsx.backup app/page.tsx"
