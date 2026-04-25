# How to Customize This Portfolio

Welcome! This portfolio has been optimized so you can easily make it your own. Follow these simple steps to update the data and images.

1. Update Personal Information
The most important file is `lib/profile-config.ts`. Open this file and change the values to your own:
- Name: Your full name.
- Title/Subtitle: Your professional roles.
- Bio: A short description of yourself.
- Contact Info: Your email, phone, and social media links.

typescript
// lib/profile-config.ts
export const profileConfig = {
  name: "Your Name",
  title: "Your Role",
  // ...
}
```

2. Update Projects
To add or remove projects, go to `components/data/projects.ts`. Each project is an object in an array. You can change the titles, descriptions, images, and tech stack here.

 3. Update Certificates
To add your certifications, go to `components/data/certificates.ts`. You can link to your certificate images and add the issuing authority.
 4. Swap Images
Place your personal photos in the `public/images/` folder.
- **Hero Image**: Used on the home page.
- **Profile Image**: Used in the About section.
- **Logo**: Your personal logo or icon.

After adding your images, make sure the paths in `lib/profile-config.ts` (under the `images` section) match your new filenames.

5. Blog Posts
If you want to add blog posts, create new `.mdx` files in the `posts/` directory. Follow the format of the existing files.

 Getting Started
Once you've made your changes, run:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see your customized portfolio!
