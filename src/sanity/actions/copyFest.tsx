import { useState } from "react";
import { CopyIcon } from "@sanity/icons/Copy";
import { useToast } from "@sanity/ui/toast";
import { useClient, type DocumentActionComponent, type SanityDocument } from "sanity";
import { useRouter } from "sanity/router";
import { apiVersion } from "../env";

const SYSTEM_FIELDS = ["_id", "_rev", "_createdAt", "_updatedAt"];
const strip = (doc: SanityDocument) =>
  Object.fromEntries(Object.entries(doc).filter(([key]) => !SYSTEM_FIELDS.includes(key)));

/**
 * Starts next year's fest: copies this fest and all of its published events into a brand-new fest.
 * The original fest is not changed at all.
 */
export const CopyFestAction: DocumentActionComponent = (props) => {
  const client = useClient({ apiVersion });
  const toast = useToast();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const source = props.published as (SanityDocument & { title?: string; slug?: { current?: string } }) | null;

  const copy = async () => {
    if (!source) return;
    setBusy(true);
    try {
      const newFestId = crypto.randomUUID();
      const events = await client.fetch<SanityDocument[]>(
        `*[_type == "event" && fest._ref == $id && !(_id in path("drafts.**"))]`,
        { id: source._id },
      );
      const tx = client.transaction().create({
        ...strip(source),
        _id: newFestId,
        _type: "fest",
        title: `${source.title ?? "Fest"} (copy)`,
        slug: { _type: "slug", current: `${source.slug?.current ?? "fest"}-copy` },
      });
      for (const ev of events) {
        tx.create({
          ...strip(ev),
          _id: crypto.randomUUID(),
          _type: "event",
          fest: { _type: "reference", _ref: newFestId },
        });
      }
      await tx.commit();
      toast.push({
        status: "success",
        title: `Copied fest with ${events.length} events`,
        description: "Rename it (e.g. COREX 2027) and update the details. The website does not change until you pick it in Website settings.",
      });
      router.navigateIntent("edit", { id: newFestId, type: "fest" });
    } catch (err) {
      toast.push({ status: "error", title: "Copy failed", description: String(err) });
    } finally {
      setBusy(false);
      setOpen(false);
      props.onComplete();
    }
  };

  return {
    label: busy ? "Copying…" : "Copy as new fest (with all events)",
    icon: CopyIcon,
    disabled: busy || !source,
    title: source ? undefined : "Publish this fest first",
    onHandle: () => setOpen(true),
    dialog: open
      ? {
          type: "confirm",
          message:
            "This creates a NEW fest with a copy of this fest's details and all its events, so you can edit them for the next fest. This fest stays exactly as it is. Continue?",
          onCancel: () => {
            setOpen(false);
            props.onComplete();
          },
          onConfirm: copy,
        }
      : null,
  };
};
