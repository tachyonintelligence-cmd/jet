# Attraction image sources and fallback behaviour

The attraction photo API searches Wikimedia Commons using the attraction and destination names. It accepts CC0, public-domain, CC BY and CC BY-SA files, and displays the Commons file page, licence and creator where supplied. Non-commercial and no-derivatives files are excluded.

If Commons cannot be reached or no reusable file is found, the API returns a real Unsplash photograph selected by attraction category so the card is not left blank. Such a photograph is explicitly labelled “illustrative fallback” and must not be represented as a verified photograph of the named attraction. Unsplash photos are used under the Unsplash License; see https://unsplash.com/license.

Wikimedia file licences vary by file. The project retains per-image source and licence links and does not assume that every Commons file is CC0. See https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia.

For a production-quality catalogue where all 225 images must depict the exact named attraction, manually verify and pin one image record per attraction (source URL, creator, licence, and local downloaded asset). The dynamic lookup and illustrative fallback guarantee a visible photo when the source responds, but they do not constitute visual verification of all 225 matches.
