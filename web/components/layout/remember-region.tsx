"use client";
import { useEffect } from "react";
import { useRegion } from "./region-preference";

/** On a region page, the enquiry form's region follows the page the visitor came through. */
export function RememberRegion({ code }: { code: string }) {
  const { choose } = useRegion();
  useEffect(() => choose(code), [code]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
