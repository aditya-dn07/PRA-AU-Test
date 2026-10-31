import type { StructureBuilder, StructureResolverContext } from "sanity/structure";
import { FORMS } from "../../lib/forms/config";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formSubmissionsStructure(S: StructureBuilder, context: StructureResolverContext) {
  return S.listItem()
    .id("formSubmissions")
    .title("Form Submissions")
    .child(S.list().id("formSubmissions").title("Form Submissions").items(
      FORMS.map(({ id: formType, title }) => S.listItem()
        .id(formType)
        .title(title)
        .child(async () => {
          const client = context.getClient({ apiVersion: "2024-01-01" });
          // Only date metadata is fetched. Exclude drafts to avoid counting a
          // published submission and its status-edit draft twice.
          const dates = await client.fetch<{ submittedDate: string }[]>(
            '*[_type == "formSubmission" && formType == $formType && defined(submittedDate) && !(_id in path("drafts.**"))]{submittedDate}',
            { formType },
          );
          const years = new Map<string, Map<string, number>>();
          for (const { submittedDate } of dates) {
            if (!/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(submittedDate)) continue;
            const year = submittedDate.slice(0, 4);
            const month = submittedDate.slice(5, 7);
            const months = years.get(year) ?? new Map<string, number>();
            months.set(month, (months.get(month) ?? 0) + 1);
            years.set(year, months);
          }

          return S.list().id(`${formType}-years`).title(title).items(
            [...years.entries()].sort(([a], [b]) => b.localeCompare(a)).map(([year, months]) => {
              const count = [...months.values()].reduce((sum, total) => sum + total, 0);
              return S.listItem().id(`${formType}-${year}`).title(`${year} (${count})`)
                .child(S.list().id(`${formType}-${year}-months`).title(`${title} — ${year}`).items(
                  [...months.entries()].sort(([a], [b]) => b.localeCompare(a)).map(([month, count]) =>
                    S.listItem().id(`${formType}-${year}-${month}`)
                      .title(`${MONTH_NAMES[Number(month) - 1]} (${count})`)
                      .child(S.documentTypeList("formSubmission")
                        .id(`${formType}-${year}-${month}-entries`)
                        .title(`${title} — ${MONTH_NAMES[Number(month) - 1]} ${year}`)
                        .filter('_type == "formSubmission" && formType == $formType && submittedDate match $prefix')
                        .params({ formType, prefix: `${year}-${month}*` })
                        .defaultOrdering([{ field: "submittedAt", direction: "desc" }])
                      )
                  ),
                ));
            }),
          );
        })
      ),
    ));
}
