#!/usr/bin/env bash
# Downloads Anjička's Behance images into this folder. Run once from this folder:
#   bash get-images.sh
# Then replace anjicka.jpg with a better, larger photo if you have one (square, ~800px).
set -e
cd "$(dirname "$0")"
curl -L -o anjicka.jpg            "https://pps.services.adobe.com/api/profile/95E0284C55D31BF07F000101@AdobeID/image/ca2cc503-b337-4217-b683-79e0b6a5b099/276"
curl -L -o mental-health-cover.jpg "https://mir-s3-cdn-cf.behance.net/project_modules/1400/cfb437242112641.69666c02c0497.jpg"
curl -L -o mental-health-full.jpg  "https://mir-s3-cdn-cf.behance.net/project_modules/1400/53cc2b242112641.69666f382213f.jpg"
echo "Done. Missing images (alms-cover, incadea-cover, performance-cover, ads-cover) fall back to drawn mock-ups."
