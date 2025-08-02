# Notion Blog Setup Guide

This guide will help you set up your Notion database to work with your blog.

## 1. Create a Notion Integration

1. Go to [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click "New integration"
3. Give it a name (e.g., "My Blog")
4. Select the workspace where your blog database will be
5. Click "Submit"
6. Copy the "Internal Integration Token" - this is your `NOTION_TOKEN`

## 2. Your Blog Database Structure

Perfect! Your database structure is already set up correctly:

### Your Properties:

- **Title** (Title) - The blog post title ✅
- **Slug** (Rich Text) - URL slug for the post ✅
- **Excerpt** (Rich Text) - Short description of the post ✅
- **Category** (Select) - Blog post category ✅
- **Tags** (Multi-select) - Blog post tags ✅
- **Author** (Person) - Post author ✅
- **Featured** (Checkbox) - Whether the post is featured ✅
- **Published** (Checkbox) - Whether the post is published ✅
- **Published Date** (Date) - When the post was published ✅
- **Cover Image** (Files & Media) - Cover image for the post ✅

### Example Database Entry:

```
| Title | Slug | Published | Published Date | Category | Tags | Featured | Author |
|-------|------|-----------|----------------|----------|------|----------|--------|
| My First Post | my-first-post | ✓ | 2024-02-08 | Technology | React, Next.js | ✓ | @you |
```

## 3. Share Database with Integration

1. Open your database in Notion
2. Click the "Share" button in the top right
3. Click "Invite" and search for your integration name
4. Give it "Edit" permissions
5. Copy the database URL - extract the database ID from it

The database ID is the string between the last `/` and the `?` in the URL:

```
https://notion.so/your-workspace/DATABASE_ID?v=...
                                 ^^^^^^^^^^^^
                                This is your database ID
```

## 4. Update Environment Variables

Update your `.env` file:

```env
NOTION_TOKEN=secret_your_integration_token_here
NOTION_DATABASE_ID=your_database_id_here
```

## 5. Test Your Setup

Run your development server:

```bash
npm run dev
```

Your blog should now pull content from your Notion database!

## How to Use Your Database

### Publishing Posts

1. **Published** checkbox: Check this to make the post visible on your blog
2. **Published Date**: Set the publication date (used for sorting)

### Content Fields

1. **Title**: Your blog post title
2. **Slug**: URL-friendly version (e.g., "my-first-post")
3. **Excerpt**: Short description shown in post previews
4. **Cover Image**: Upload an image file for the post cover

### Organization

1. **Category**: Select from your categories (Technology, Design, etc.)
2. **Tags**: Add multiple tags for better organization
3. **Author**: Assign the post author
4. **Featured**: Check to highlight on homepage

### Category Examples

Create categories like:

- Technology
- Design
- Business
- Marketing
- Leadership

### Tag Examples

Create tags like:

- React
- Next.js
- JavaScript
- UI/UX
- Startup
- Remote Work

## Writing Posts

1. Create a new page in your database
2. Fill in all the properties:
   - Set the **Title**
   - Add a **Slug** (URL-friendly, like "my-awesome-post")
   - Write an **Excerpt** (short description)
   - Select a **Category**
   - Add relevant **Tags**
   - Set the **Author**
   - Upload a **Cover Image** (optional)
   - Set the **Published Date**
   - Check **Featured** if you want it highlighted
   - Check **Published** when ready to go live
3. Write your content using Notion's rich text editor
4. Your post will automatically appear on your blog!

## Troubleshooting

### Common Issues:

1. **Posts not showing up**:
   - Make sure **Published** checkbox is checked
   - Verify **Published Date** is set
2. **Integration not working**: Make sure you've shared the database with your integration
3. **Environment variables**: Ensure your `.env` file has the correct tokens
4. **Database ID**: Double-check the database ID format

### Error Messages:

- `NOTION_TOKEN is not set`: Add your integration token to `.env`
- `NOTION_DATABASE_ID is not set`: Add your database ID to `.env`
- `Error fetching posts`: Check your integration permissions and database sharing

## Advanced Features

### Custom Slugs

Your **Slug** field allows you to control the exact URL for each post. Make sure slugs are:

- URL-friendly (lowercase, hyphens instead of spaces)
- Unique for each post
- Descriptive of the content

### SEO Optimization

Your current setup is great for SEO:

- **Title** for page titles
- **Excerpt** for meta descriptions
- **Cover Image** for social sharing
- **Slug** for clean URLs

### Content Scheduling

Set future dates in the **Published Date** field to schedule posts. Just make sure to check the **Published** checkbox when you're ready for them to go live.

### Author Management

The **Author** field links to Notion users. You can:

- Assign different authors to different posts
- Use the author's Notion profile picture automatically
- Extend the system later to include author bios and social links
