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
    },
    {
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    },
    {
      name: "numberOfBlogs",
      title: "Number of Blogs to Display",
      type: "number",
      initialValue: 3,
      validation: (Rule) => Rule.min(1).max(10),
    },
    {
      name: "showAllBlogs",
      title: "Show All Blogs",
      type: "boolean",
      description: "If enabled, shows all blogs from the blog list",
      initialValue: false,
    },
  ],
});

