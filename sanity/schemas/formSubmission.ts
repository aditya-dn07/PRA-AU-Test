import { defineField, defineType } from "sanity";
import { FORMS } from "../../lib/forms/config";
import { SITE_TIMEZONE } from "../../lib/forms/date";

export default defineType({
  name: "formSubmission",
  title: "Form Submission",
  type: "document",
  orderings: [{
    title: "Newest first",
    name: "newestFirst",
    by: [{ field: "submittedAt", direction: "desc" }],
  }],
  fields: [
    defineField({
      name: "formType", title: "Form", type: "string", readOnly: true,
      options: { list: FORMS.map(({ id, title }) => ({ title, value: id })) },
    }),
    defineField({ name: "name", title: "Name", type: "string", readOnly: true }),
    defineField({ name: "email", title: "Email", type: "string", readOnly: true }),
    defineField({ name: "phone", title: "Phone", type: "string", readOnly: true }),
    defineField({ name: "message", title: "Message", type: "text", readOnly: true }),
    defineField({ name: "sourcePage", title: "Source page", type: "string", readOnly: true }),
    defineField({
      name: "extraFields", title: "Extra fields", type: "array", readOnly: true,
      of: [{
        type: "object",
        fields: [
          { name: "label", title: "Label", type: "string", readOnly: true },
          { name: "value", title: "Value", type: "text", readOnly: true },
        ],
        preview: { select: { title: "label", subtitle: "value" } },
      }],
    }),
    defineField({
      name: "status", title: "Status", type: "string", initialValue: "new",
      options: { list: [
        { title: "New", value: "new" },
        { title: "Contacted", value: "contacted" },
        { title: "Closed", value: "closed" },
      ] },
    }),
    defineField({ name: "submittedAt", title: "Submitted at", type: "datetime", readOnly: true }),
    defineField({ name: "submittedDate", title: "Submitted date", type: "string", readOnly: true }),
  ],
  preview: {
    select: { name: "name", email: "email", status: "status", submittedAt: "submittedAt" },
    prepare({ name, email, status, submittedAt }) {
      const date = new Date(submittedAt);
      const dateTime = Number.isNaN(date.getTime()) ? "" : date.toLocaleString("en-AU", {
        timeZone: SITE_TIMEZONE, dateStyle: "medium", timeStyle: "short",
      });
      return { title: name, subtitle: `${dateTime} | ${email || ""} | ${status || "new"}` };
    },
  },
});
