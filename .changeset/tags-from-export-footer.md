---
'medmark': patch
---

Read tags from the export's own footer when the live post page does not supply them. Tags were only ever taken from the
`window.__APOLLO_STATE__` embedded in the scraped Medium page, which Medium frequently no longer serves, so posts were
landing with no tags at all. Every published post in an export lists its tags in a `<p class="p-tags">` footer; medmark
now falls back to that, using the same slug form as before.
