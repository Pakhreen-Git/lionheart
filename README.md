# Lionheart Group Website

## Architecture

The project uses a headless WordPress architecture.

- **Frontend:** Next.js, React and TypeScript.
- **Backend:** WordPress with the custom Lionheart Enquiries plugin.
- **Communication:** WordPress REST API.
- **Database:** MySQL (managed by WordPress).

### How it works

- Next.js handles the public website, design, animations and enquiry form.
- WordPress stores and manages customer enquiries.
- Next.js sends enquiry submissions through a server-side API route (`/api/enquiries`).
- WordPress provides the administration dashboard for viewing and managing enquiries.
- The Next.js `/login` page redirects clients to WordPress administration.

The frontend and backend are independently hosted and can be migrated to different hosting providers.

## Environment Variables

Create a `.env.local` file in the project root.

```env
WORDPRESS_API_URL=https://YOUR_WORDPRESS_DOMAIN
WORDPRESS_ADMIN_URL=https://YOUR_WORDPRESS_DOMAIN/wp-admin/
