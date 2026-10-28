"use client";

import { cloneElement, useId, type ReactElement } from "react";

export default function AccessibleField({ label, children }: {
  label: string;
  children: ReactElement<{ id?: string; autoComplete?: string }>;
}) {
  const generatedId = useId();
  const id = children.props.id || generatedId;
  const name = label.toLowerCase();
  const autoComplete = children.props.autoComplete ||
    (name.includes("email") ? "email" : name.includes("phone") ? "tel" :
      name.includes("first name") ? "given-name" : name.includes("last name") ? "family-name" :
      name.includes("company") ? "organization" : /^(full )?name$/.test(name) ? "name" : undefined);
  return <>
    <label htmlFor={id} className="sr-only">{label}</label>
    {cloneElement(children, { id, ...(autoComplete ? { autoComplete } : {}) })}
  </>;
}
