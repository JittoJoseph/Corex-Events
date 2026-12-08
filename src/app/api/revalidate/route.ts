import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_TAG } from "@/sanity/env";

/**
 * Called by a Sanity webhook every time content is published, changed or deleted.
 * It expires the cached Sanity data so the website shows the change on the next visit.
 * The request is verified with the webhook's signing secret (SANITY_REVALIDATE_SECRET).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "Missing SANITY_REVALIDATE_SECRET" }, { status: 500 });
  }

  try {
    // `true` waits briefly so the published content is readable before we revalidate.
    const { isValidSignature, body } = await parseBody<{ _type?: string; _id?: string }>(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }

    revalidateTag(SANITY_TAG, { expire: 0 });
    return NextResponse.json({ revalidated: true, tag: SANITY_TAG, type: body?._type, id: body?._id, now: Date.now() });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Revalidation failed" }, { status: 500 });
  }
}
