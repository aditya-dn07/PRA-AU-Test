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
      name: "selectedBlogIds",
      title: "Selected Blog IDs",
      type: "array",
      of: [{ type: "number" }],
      description: "Select specific blog IDs from the blogs list to display. Blogs will be shown in the order selected.",
      validation: (Rule) =>
        Rule.custom((selectedBlogIds) => {
          if (!selectedBlogIds || selectedBlogIds.length === 0) {
            return "Please select at least one blog to display";
          }
          if (selectedBlogIds.length > 10) {
            return "Maximum 10 blogs can be displayed";
          }
          return true;
        }),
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

