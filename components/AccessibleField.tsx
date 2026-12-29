"use client";

import { cloneElement, useId, type ReactElement } from "react";

export default function AccessibleField({ label, children, visible = false }: {
  label: string;
  visible?: boolean;
  children: ReactElement<{ id?: string; autoComplete?: string; required?: boolean }>;
}) {
  const generatedId = useId();
  const id = children.props.id || generatedId;
  const name = label.toLowerCase();
  const autoComplete = children.props.autoComplete ||
    (name.includes("email") ? "email" : name.includes("phone") ? "tel" :
      name.includes("first name") ? "given-name" : name.includes("last name") ? "family-name" :
      name.includes("company") ? "organization" : /^(full )?name$/.test(name) ? "name" : undefined);
  return <>
    <label htmlFor={id} className={visible ? "mb-1 block text-sm leading-snug text-zinc-700" : "sr-only"}>
      {label}{visible && children.props.required && <span aria-hidden="true">*</span>}
    </label>
    {cloneElement(children, { id, ...(autoComplete ? { autoComplete } : {}) })}
  </>;
}
