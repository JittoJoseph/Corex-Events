import type { StructureResolver } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { AddIcon } from "@sanity/icons/Add";
import { CalendarIcon } from "@sanity/icons/Calendar";
import { CogIcon } from "@sanity/icons/Cog";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

export const SETTINGS_ID = "siteSettings";

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Tech Fest CMS")
    .items([
      S.listItem()
        .title("Website settings (which fest is live)")
        .id(SETTINGS_ID)
        .icon(CogIcon)
        .child(S.document().schemaType("siteSettings").documentId(SETTINGS_ID).title("Website settings")),
      S.divider(),
      S.listItem()
        .title("Fests")
        .id("fests")
        .icon(CalendarIcon)
        .child(
          S.documentTypeList("fest")
            .title("Fests")
            .defaultOrdering([{ field: "_createdAt", direction: "desc" }])
            .child((festId) =>
              S.list()
                .title("Fest")
                .items([
                  S.listItem()
                    .title("Fest details (homepage, music night, contacts, FAQ)")
                    .id("details")
                    .icon(DocumentTextIcon)
                    .child(S.document().schemaType("fest").documentId(festId)),
                  orderableDocumentListDeskItem({
                    type: "event",
                    id: `events-${festId}`,
                    title: "Events (drag to reorder)",
                    filter: "fest._ref == $festId",
                    params: { festId },
                    createIntent: false,
                    menuItems: [
                      S.menuItem()
                        .title("Add event")
                        .icon(AddIcon)
                        .intent({ type: "create", params: [{ type: "event", template: "event-in-fest" }, { festId }] })
                        .showAsAction(true)
                        .serialize(),
                    ],
                    S,
                    context,
                  }),
                ]),
            ),
        ),
    ]);
