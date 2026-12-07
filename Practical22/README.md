# Experiment 22

Aim: Deploy a tested and optimized static website on GitHub Pages. Create and configure the repository, upload the required website files.

Steps
1. Create a free account on github.com and sign in.
2. Click New repository. Give it the name username.github.io (for a user site) or any name such as college-site. Select Public and click Create repository.
3. Keep the website files ready (index.html, css/, js/, images/) with index.html in the root folder.
4. Upload the files using either method below.
Method 1: Upload through browser
Open the repository > Add file > Upload files > drag and drop all files and folders > Commit changes.
Method 2: Using Git commands
git init
git add .
git commit -m "Initial commit of college website"
git branch -M main
git remote add origin https://github.com/username/college-site.git
git push -u origin main

Enable GitHub Pages
5. Open the repository > Settings > Pages.
6. Under Build and deployment, select Source: Deploy from a branch. Choose Branch: main and Folder: / (root). Click Save.
7. Wait for one to two minutes. The live site URL appears at the top of the Pages settings:
https://username.github.io/college-site/

8. Open the URL in a browser and verify that all pages, images, styles and links load correctly.
