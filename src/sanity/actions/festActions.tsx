import { useState } from "react";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { LaunchIcon } from "@sanity/icons/Launch";
import { useToast } from "@sanity/ui/toast";
import { useClient, useEditState, type DocumentActionComponent } from "sanity";
import { apiVersion } from "../env";
import { SETTINGS_ID } from "../structure";

/** Which fest is live right now (updates in real time, via the Studio's shared connection). */
function useLiveFestId() {
  const { published, ready } = useEditState(SETTINGS_ID, "siteSettings", "low");
  if (!ready) return undefined;
  return (
    (published as { liveFest?: { _ref?: string } } | null)?.liveFest?._ref ??
    null
  );
}

/** "Make this the live fest": switches what the public sees, in one click. */
export const MakeLiveAction: DocumentActionComponent = (props) => {
  const client = useClient({ apiVersion });
  const toast = useToast();
  const liveId = useLiveFestId();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const isLive = liveId === props.id;
  const title =
    (props.published as { title?: string } | null)?.title ?? "this fest";

  return {
    label: isLive
      ? "This fest is live"
      : busy
        ? "Switching…"
        : "Make this the live fest",
    icon: EarthGlobeIcon,
    tone: "positive",
    disabled: isLive || busy || !props.published || liveId === undefined,
    title: !props.published
      ? "Publish this fest first"
      : isLive
        ? "The website already shows this fest"
        : undefined,
    onHandle: () => setOpen(true),
    dialog: open
      ? {
          type: "confirm",
          tone: "caution",
          message: `Show ${title} on the public website now? The current fest stays saved and you can switch back any time.`,
          onCancel: () => {
            setOpen(false);
            props.onComplete();
          },
          onConfirm: async () => {
            setBusy(true);
            try {
              await client.createOrReplace({
                _id: SETTINGS_ID,
                _type: "siteSettings",
                liveFest: { _type: "reference", _ref: props.id },
              });
              // Remove any unpublished edits of the settings so they don't override this.
              await client
                .delete(`drafts.${SETTINGS_ID}`)
                .catch(() => undefined);
              toast.push({
                status: "success",
                title: `${title} is now live`,
                description: "The website updates within a few seconds.",
              });
            } catch (err) {
              toast.push({
                status: "error",
                title: "Could not switch",
                description: String(err),
              });
            } finally {
              setBusy(false);
              setOpen(false);
              props.onComplete();
            }
          },
        }
      : null,
  };
};

/** "Open on website": the live site for the live fest, otherwise its preview page. */
export const OpenOnWebsiteAction: DocumentActionComponent = (props) => {
  const liveId = useLiveFestId();
  const slug = (props.published as { slug?: { current?: string } } | null)?.slug
    ?.current;
  const isLive = liveId === props.id;
  return {
    label: isLive ? "Open website" : "Preview on website",
    icon: LaunchIcon,
    disabled: !slug && !isLive,
    title:
      !slug && !isLive ? "Publish the fest with a URL name first" : undefined,
    onHandle: () => {
      window.open(
        isLive ? "/" : `/fest/${slug}`,
        "_blank",
        "noopener,noreferrer",
      );
      props.onComplete();
    },
  };
};
