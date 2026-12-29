import { Fragment } from "react";
import type { getAustralianPolicyContact } from "@/lib/link-url";

export default function PolicyContactLinks({ contact }: {
  contact: NonNullable<ReturnType<typeof getAustralianPolicyContact>>;
}) {
  return (
    <>
      {contact.label}:{" "}
      {contact.links.map(({ href, value }, index) => (
        <Fragment key={href}>
          {index > 0 && " or "}
          <a className="underline hover:text-[#ffcb05]" href={href}>{value}</a>
        </Fragment>
      ))}
    </>
  );
}
