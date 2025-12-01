import { defineType } from "sanity";

export default defineType({
  name: "homeLatestBlogsSection",
  title: "Home Latest Blogs Section",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Section Title",
      type: "string",
      description: "Main heading for the section (e.g., 'Our Latest Blogs')",
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      description: "Optional subtitle or description text",
    },
    {
      name: "selectedBlogs",
      title: "Selected Blogs",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "blog" }],
        },
      ],
      description:
        "Select specific blog posts to display. Blogs will be shown in the order selected.",
    },
    {
      name: "showAllBlogs",
      title: "Show All Blogs",
      type: "boolean",
      description:
        "If enabled, shows all blogs from the blog list (ignores selected blog IDs)",
      initialValue: false,
    },
  ],
});


