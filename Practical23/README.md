# Experiment 23

Aim: Perform maintenance of the deployed website by updating webpage content, checking and correcting broken links, validating HTML and CSS, and verifying accessibility and responsive behavior across different screen sizes.

1. Updating webpage content
Edit the required file (for example index.html) locally or directly on GitHub, then commit and push the changes:
git add index.html
git commit -m "Updated events section and contact details"
git push origin main

The changes appear on the live GitHub Pages site within a minute or two.
2. Checking and correcting broken links
Links were checked with the W3C Link Checker (validator.w3.org/checklink) and a Chrome extension (Check My Links). Each 404 or incorrect link was corrected as shown below.
<!-- Before -->
<a href="evnts.html">Events</a>
<img src="image/logo.png" alt="Logo">

<!-- After -->
<a href="events.html">Events</a>
<img src="images/logo.png" alt="College logo">

3. Validating HTML and CSS
HTML was validated at validator.w3.org and CSS at jigsaw.w3.org/css-validator. All reported errors and warnings were fixed and the pages were validated again until no errors remained.
4. Verifying accessibility
Checked with the Lighthouse Accessibility audit and WAVE tool: alt text on all images, proper heading order, label for every form control, sufficient colour contrast, and keyboard (Tab) navigation with a visible focus outline.
5. Verifying responsive behaviour
Tested in Chrome DevTools Device Toolbar at 360px, 768px, 1024px and 1366px widths and on a real mobile phone. Layout, navigation menu, images and text were confirmed to adjust properly with no horizontal scrolling.
6. Final check
After redeployment, the live site URL was reopened and all pages were verified.
