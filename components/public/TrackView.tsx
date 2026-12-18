"use client";
import { useEffect } from "react";
import { track } from "./CompanyCard";

export default function TrackView({ id }: { id: string }) {
  useEffect(() => { track(id, "view"); }, [id]);
  return null;
}
