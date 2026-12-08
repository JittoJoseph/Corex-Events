import type {
  StructureBuilder,
  StructureResolver,
  StructureResolverContext,
} from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { distinctUntilChanged, map } from "rxjs";
import { apiVersion } from "./env";
import { AddIcon } from "@sanity/icons/Add";
import { ArchiveIcon } from "@sanity/icons/Archive";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe";
import { RocketIcon } from "@sanity/icons/Rocket";
import { CalendarIcon } from "@sanity/icons/Calendar";

export const SETTINGS_ID = "siteSettings";

type FestRow = { _id: string; title?: string };
type MenuData = { liveId?: string; fests: FestRow[] };

const MENU_QUERY = `{
  "liveId": *[_id == "${SETTINGS_ID}"][0].liveFest._ref,
  "fests": *[_type == "fest" && !(_id in path("drafts.**"))] | order(_createdAt desc){_id, title}
}`;

/** The pane for one fest: its events (drag to reorder) and its details. */
function festPane(
  S: StructureBuilder,
  context: StructureResolverContext,
  fest: FestRow,
  isLive: boolean,
) {
  const title = fest.title ?? "Untitled fest";
  return S.list()
    .id(`fest-${fest._id}`)
    .title(isLive ? `${title} (live)` : title)
    .items([
      orderableDocumentListDeskItem({
        type: "event",
        id: `events-${fest._id}`,
        title: "Events (drag to reorder)",
        icon: RocketIcon,
        filter: "fest._ref == $festId",
        params: { festId: fest._id },
        createIntent: false,
        menuItems: [
          S.menuItem()
            .title("Add event")
            .icon(AddIcon)
            .intent({
              type: "create",
              params: [
                { type: "event", template: "event-in-fest" },
                { festId: fest._id },
              ],
            })
            .showAsAction(true)
            .serialize(),
        ],
        S,
        context,
      }),
      S.listItem()
        .id("details")
        .title("Homepage, music night, contacts & FAQ")
        .icon(DocumentTextIcon)
        .child(
          S.document().schemaType("fest").documentId(fest._id).title(title),
        ),
    ]);
}

export const structure: StructureResolver = (S, context) => {
  // Rebuild the menu whenever a fest or the live-fest setting changes.
  // documentStore.listenQuery shares the Studio's single live connection (a separate
  // client.listen per pane can use up the browser's connections and stall document loading).
  return context.documentStore
    .listenQuery(
      { fetch: MENU_QUERY, listen: `*[_type in ["fest", "siteSettings"]]` },
      {},
      {
        apiVersion,
        perspective: "published",
        throttleTime: 1000,
        tag: "fest-menu",
      },
    )
    .pipe(
      map((data: MenuData | null) => data ?? { fests: [] }),
      distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
      map(({ liveId, fests }) => {
        const live = fests.find((f) => f._id === liveId);
        const others = fests.filter((f) => f._id !== liveId);

        return S.list()
          .title("Tech Fest CMS")
          .items([
            live
              ? S.listItem()
                  .id(live._id)
                  .title(`${live.title} (live on website)`)
                  .icon(EarthGlobeIcon)
                  .child(festPane(S, context, live, true))
              : S.listItem()
                  .id("no-live")
                  .title("No fest is live: pick one below")
                  .icon(EarthGlobeIcon)
                  .child(
                    S.document()
                      .schemaType("siteSettings")
                      .documentId(SETTINGS_ID)
                      .title("Which fest is live"),
                  ),

            S.listItem()
              .id("other-fests")
              .title(`Other fests (${others.length})`)
              .icon(ArchiveIcon)
              .child(
                S.list()
                  .id("other-fests-list")
                  .title("Other fests (next year's drafts and past years)")
                  .items(
                    others.length
                      ? others.map((fest) =>
                          S.listItem()
                            .id(fest._id)
                            .title(fest.title ?? "Untitled fest")
                            .icon(CalendarIcon)
                            .child(festPane(S, context, fest, false)),
                        )
                      : [
                          S.listItem()
                            .id("how-to-add")
                            .title(
                              'None yet. Use "Copy as new fest" on the live fest.',
                            )
                            .icon(CalendarIcon)
                            .child(
                              S.documentTypeList("fest").title("All fests"),
                            ),
                        ],
                  ),
              ),

            S.divider(),

            S.listItem()
              .id(SETTINGS_ID)
              .title("Change which fest is live")
              .icon(CogIcon)
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId(SETTINGS_ID)
                  .title("Which fest is live"),
              ),
          ]);
      }),
    );
};
